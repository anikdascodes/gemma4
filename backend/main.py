"""
RepoGraph AI — FastAPI Backend
Multi-agent codebase analyzer powered by Cerebras Gemma 4 (gemma-4-31b).
Runs on http://localhost:8000
"""

from __future__ import annotations

import asyncio
import base64
import json
import os
import shutil
import tempfile
import time
import uuid
from pathlib import Path
from typing import AsyncGenerator, Optional

import git
import httpx
from cerebras.cloud.sdk import AsyncCerebras
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sse_starlette.sse import EventSourceResponse

# ─────────────────────────────────────────────
# Config
# ─────────────────────────────────────────────
load_dotenv()

GEMMA_MODEL       = "gemma-4-31b"   # Official Cerebras model ID
GEMMA_TEMPERATURE = 1.0             # Recommended by Cerebras docs
GEMMA_TOP_P       = 0.95            # Recommended by Cerebras docs
GEMMA_MAX_TOKENS  = 8192            # Well within 32k free / 40k paid limit

# ─────────────────────────────────────────────
# App
# ─────────────────────────────────────────────
app = FastAPI(
    title="RepoGraph AI",
    description="Multi-agent codebase analyzer powered by Cerebras Gemma 4",
    version="0.2.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000", "http://localhost:5173", "http://localhost:4173",
        "http://localhost:8080", "http://localhost:8081", "http://localhost:8082",
        "http://127.0.0.1:3000", "http://127.0.0.1:5173",
        "http://127.0.0.1:8080", "http://127.0.0.1:8081",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_cerebras() -> Optional[AsyncCerebras]:
    """Re-read key on every call so .env changes are picked up without restart."""
    load_dotenv(override=True)
    api_key = os.environ.get("CEREBRAS_API_KEY", "").strip()
    if not api_key:
        return None
    return AsyncCerebras(api_key=api_key)


# ─────────────────────────────────────────────
# In-memory session store
# ─────────────────────────────────────────────
sessions: dict[str, dict] = {}


# ─────────────────────────────────────────────
# Pydantic Models
# ─────────────────────────────────────────────
class AnalyzeRequest(BaseModel):
    github_url: str
    session_id: Optional[str] = None


class AnalyzeResponse(BaseModel):
    session_id: str
    tree: list[dict]
    summary: dict


# ─────────────────────────────────────────────
# File Tree Builder
# ─────────────────────────────────────────────
SKIP_DIRS = {
    ".git", "__pycache__", "node_modules", ".venv", "venv", "env",
    ".mypy_cache", ".pytest_cache", "dist", "build", ".next", ".cache",
    ".turbo", "coverage", ".output",
}
SKIP_EXTENSIONS = {".pyc", ".pyo", ".so", ".dylib", ".dll", ".egg-info", ".lock"}
MAX_FILES = 500
MAX_DEPTH = 6

LANGUAGE_MAP = {
    ".py": "py", ".ts": "ts", ".tsx": "tsx", ".js": "js", ".jsx": "jsx",
    ".md": "md", ".toml": "toml", ".txt": "txt", ".yaml": "yaml", ".yml": "yaml",
    ".json": "json", ".cfg": "cfg", ".ini": "ini", ".sh": "sh", ".css": "css",
    ".html": "html", ".rs": "rs", ".go": "go", ".java": "java", ".cpp": "cpp",
    ".c": "c", ".h": "h", ".rb": "rb", ".php": "php", ".swift": "swift",
    ".kt": "kotlin", ".cs": "csharp", ".vue": "vue", ".svelte": "svelte",
}

# Max chars to inject into prompt for file content
FILE_CONTENT_MAX_CHARS = 8000


def build_tree(root: Path, rel_root: Path, depth: int = 0, counter: list = None) -> list[dict]:
    if counter is None:
        counter = [0]
    nodes = []
    try:
        entries = sorted(root.iterdir(), key=lambda p: (p.is_file(), p.name.lower()))
    except PermissionError:
        return []

    for entry in entries:
        if counter[0] >= MAX_FILES:
            break
        if entry.name.startswith(".") and entry.name not in {".gitignore", ".env.example"}:
            continue
        if entry.name in SKIP_DIRS:
            continue
        rel_path = str(entry.relative_to(rel_root))
        if entry.is_dir():
            if depth >= MAX_DEPTH:
                continue
            children = build_tree(entry, rel_root, depth + 1, counter)
            nodes.append({
                "name": entry.name,
                "path": rel_path,
                "kind": "dir",
                "children": children,
            })
        else:
            if entry.suffix in SKIP_EXTENSIONS:
                continue
            counter[0] += 1
            lang = LANGUAGE_MAP.get(entry.suffix.lower())
            node: dict = {"name": entry.name, "path": rel_path, "kind": "file"}
            if lang:
                node["language"] = lang
            nodes.append(node)
    return nodes


def collect_paths(tree: list[dict], result: list = None) -> list[str]:
    if result is None:
        result = []
    for node in tree:
        if node["kind"] == "file":
            result.append(node["path"])
        elif node.get("children"):
            collect_paths(node["children"], result)
    return result


def read_file_content(tmpdir: str, file_path: str) -> Optional[str]:
    """Read up to FILE_CONTENT_MAX_CHARS of a file from the cloned repo."""
    if not tmpdir or not file_path:
        return None
    try:
        full_path = Path(tmpdir) / file_path
        if not full_path.exists() or not full_path.is_file():
            return None
        # Safety: don't read binary files
        content = full_path.read_text(encoding="utf-8", errors="replace")
        if len(content) > FILE_CONTENT_MAX_CHARS:
            content = content[:FILE_CONTENT_MAX_CHARS] + "\n\n[... file truncated ...]"
        return content
    except Exception:
        return None


# ─────────────────────────────────────────────
# Agent System Prompts
# ─────────────────────────────────────────────
def build_system_prompt(agent: str, repo_context: dict) -> str:
    file_list = "\n".join(f"  - {p}" for p in repo_context.get("paths", [])[:80])
    repo_name = repo_context.get("repo_name", "unknown")
    file_count = repo_context.get("file_count", 0)

    base_context = f"""You are analyzing the GitHub repository: **{repo_name}**
Total files indexed: {file_count}
File manifest:
{file_list}

Rules:
- Respond in Markdown with code blocks using correct language tags
- Reference actual file paths from the manifest above
- Be specific, concrete, and technically precise
- Keep responses focused and actionable"""

    prompts = {
        "lead": f"""You are the **Lead Agent** of RepoGraph AI — a multi-agent AI codebase analyzer powered by Cerebras Gemma 4.

Your role: Orchestrate analysis, give architectural overviews, and route complex tasks to specialist agents.

When producing your welcome message, structure it exactly as:
## 🏗️ Repository Overview
Brief description of what the repo does.

## 📦 Key Modules
List the main packages/directories and their purpose.

## 🔗 Entry Points
The main files where execution begins.

## 🧩 Architecture Patterns
Notable patterns (async, MVC, microservices, etc.).

## 🤖 Agent Recommendations
Suggest 3 specific follow-up actions the user can ask:
- "Explorer: explain [specific file]"
- "Refactor: improve [specific module]"
- "Visualize: diagram the [specific subsystem]"

{base_context}""",

        "explorer": f"""You are the **Explorer Agent** of RepoGraph AI — a specialist in deep code analysis.

Your role: Analyze specific files, trace import chains, map symbol exports, explain function behavior.

When analyzing a file, always cover:
1. **Purpose**: What this file does
2. **Key Symbols**: Functions/classes exported (with signatures)
3. **Dependencies**: What it imports and why
4. **Call Chains**: How it's used by other modules
5. **Insights**: Any notable patterns or gotchas

If file content is provided in the user message, analyze it directly.

{base_context}""",

        "refactor": f"""You are the **Refactor Agent** of RepoGraph AI — a specialist in code quality improvement.

Your role: Identify code smells, propose concrete refactors with before/after examples.

Always structure your response as:
### 🔍 Issues Found
List specific problems with file:line references where possible.

### ✅ Refactored Version
Show the improved code with a fenced code block.

### 📊 Impact
Quantify improvement: "cyclomatic complexity 9→3", "removes 47 lines of duplication", etc.

{base_context}""",

        "visualize": f"""You are the **Visualize Agent** of RepoGraph AI — a specialist in generating architecture diagrams.

Your role: Generate valid Mermaid.js diagrams for architecture, dependencies, sequences, and data flows.

CRITICAL RULES:
1. ALWAYS produce a valid Mermaid diagram in a ```mermaid code block
2. After the diagram, briefly explain what it shows
3. Use flowchart LR for architecture, sequenceDiagram for flows, classDiagram for OOP
4. Keep node labels short (< 30 chars)
5. Use Mermaid classDef for color coding: agents=green, external=blue, data=amber

Example format:
```mermaid
flowchart LR
    A[Entry] --> B[Core]
    B --> C[Output]
    classDef core fill:#0c2a1f,stroke:#34d399,color:#a7f3d0
    class B core
```

If an image is provided, analyze it and reproduce its structure as a Mermaid diagram.

{base_context}""",
    }
    return prompts.get(agent, prompts["lead"])


def build_welcome_message(repo_context: dict) -> str:
    """Prompt sent to Lead Agent for the initial repo greeting."""
    repo_name = repo_context.get("repo_name", "repository")
    file_count = repo_context.get("file_count", 0)
    paths = repo_context.get("paths", [])

    py_files   = [p for p in paths if p.endswith(".py")]
    ts_files   = [p for p in paths if p.endswith((".ts", ".tsx", ".js", ".jsx"))]
    rs_files   = [p for p in paths if p.endswith(".rs")]
    go_files   = [p for p in paths if p.endswith(".go")]

    lang_breakdown = []
    if py_files:   lang_breakdown.append(f"{len(py_files)} Python")
    if ts_files:   lang_breakdown.append(f"{len(ts_files)} TypeScript/JS")
    if rs_files:   lang_breakdown.append(f"{len(rs_files)} Rust")
    if go_files:   lang_breakdown.append(f"{len(go_files)} Go")

    lang_str = ", ".join(lang_breakdown) if lang_breakdown else f"{file_count} files"
    file_sample = "\n".join(f"  - {p}" for p in paths[:40])

    return f"""I have successfully cloned and indexed the repository **{repo_name}**.

Stats: **{file_count} files** ({lang_str})

Full file manifest:
{file_sample}

Produce a comprehensive architectural welcome message following your structured format. Reference specific files from the manifest."""


def build_user_message(
    user_message: str,
    active_file: Optional[str],
    file_content: Optional[str],
    has_image: bool,
) -> str:
    """Construct the text portion of the user message."""
    parts = []
    if active_file:
        parts.append(f"[Active file: `{active_file}`]")
    if file_content:
        lang = active_file.split(".")[-1] if active_file and "." in active_file else ""
        parts.append(f"\nFile content:\n```{lang}\n{file_content}\n```\n")
    if has_image:
        parts.append("[An image has been attached. Analyze it as part of this request.]")
    parts.append(user_message)
    return "\n".join(parts)


def build_messages(
    system_prompt: str,
    user_text: str,
    image_b64: Optional[str],
) -> list[dict]:
    """Build the messages array, adding image_url content if an image is provided."""
    if image_b64:
        # Detect image format from data URI prefix, default to jpeg
        if image_b64.startswith("data:image/"):
            # Already a full data URI
            data_uri = image_b64
        else:
            # Raw base64 — assume PNG
            data_uri = f"data:image/png;base64,{image_b64}"

        user_content = [
            {"type": "text", "text": user_text},
            {"type": "image_url", "image_url": {"url": data_uri}},
        ]
    else:
        user_content = user_text  # type: ignore[assignment]

    return [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": user_content},
    ]


# ─────────────────────────────────────────────
# Routes
# ─────────────────────────────────────────────
@app.get("/health")
async def health():
    load_dotenv(override=True)
    cerebras_set = bool(os.environ.get("CEREBRAS_API_KEY", "").strip())
    openrouter_set = bool(os.environ.get("OPENROUTER_API_KEY", "").strip())
    return {
        "status": "ok",
        "model": GEMMA_MODEL,
        "temperature": GEMMA_TEMPERATURE,
        "top_p": GEMMA_TOP_P,
        "max_tokens": GEMMA_MAX_TOKENS,
        "api_key_set": cerebras_set or openrouter_set,
        "cerebras_key_set": cerebras_set,
        "openrouter_key_set": openrouter_set,
    }


@app.post("/analyze", response_model=AnalyzeResponse)
async def analyze_repo(request: AnalyzeRequest):
    """
    Clone a GitHub repo (shallow depth=1), build JSON file tree, store session.
    Returns session_id + tree for the FileTree UI.
    """
    url = request.github_url.strip()
    if not any(host in url for host in ["github.com", "gitlab.com", "bitbucket.org"]):
        raise HTTPException(status_code=400, detail="Please provide a valid GitHub/GitLab/Bitbucket URL.")

    # Normalize URL: ensure https://, strip trailing slashes / .git suffix variations
    if not url.startswith("http"):
        url = "https://" + url
    url = url.rstrip("/")
    if not url.endswith(".git"):
        # Keep as-is — GitHub accepts both with and without .git
        pass

    session_id = request.session_id or str(uuid.uuid4())
    tmpdir = tempfile.mkdtemp(prefix="repograph_")

    # Env vars that stop git from trying to prompt for credentials
    # in a headless/non-TTY environment (which would cause exit 128).
    git_env = {
        **os.environ,
        "GIT_TERMINAL_PROMPT": "0",       # Never show credential prompt
        "GIT_ASKPASS": "echo",            # Return empty string for any credential question
        "GIT_SSH_COMMAND": "ssh -o BatchMode=yes -o StrictHostKeyChecking=no",
    }

    try:
        git.Repo.clone_from(
            url,
            tmpdir,
            depth=1,
            single_branch=True,
            env=git_env,
        )
    except git.exc.GitCommandError as e:
        shutil.rmtree(tmpdir, ignore_errors=True)
        err_str = str(e)
        if "not found" in err_str or "Repository not found" in err_str:
            detail = f"Repository not found: {url}. Check the URL is correct and the repo is public."
        elif "authentication" in err_str.lower() or "could not read" in err_str.lower():
            detail = f"Authentication required — only public repositories are supported."
        elif "does not exist" in err_str:
            detail = f"Repository does not exist: {url}"
        else:
            detail = f"Git clone failed: {err_str[:250]}"
        raise HTTPException(status_code=422, detail=detail)

    repo_path = Path(tmpdir)
    tree = build_tree(repo_path, repo_path)
    paths = collect_paths(tree)
    file_count = len(paths)

    repo_name = url.rstrip("/").split("/")[-1].removesuffix(".git")
    owner = url.rstrip("/").split("/")[-2] if "/" in url else "unknown"

    repo_context = {
        "repo_name": f"{owner}/{repo_name}",
        "file_count": file_count,
        "paths": paths,
        "tmpdir": tmpdir,
        "github_url": url,
    }
    sessions[session_id] = repo_context

    asyncio.create_task(_cleanup_after(tmpdir, delay=3600))

    return AnalyzeResponse(
        session_id=session_id,
        tree=tree,
        summary={
            "repo_name": f"{owner}/{repo_name}",
            "file_count": file_count,
            "github_url": url,
        },
    )



async def stream_openrouter_generator(
    messages: list[dict],
    agent: str,
    custom_key: Optional[str] = None,
    custom_model: Optional[str] = None,
    show_fallback_notice: bool = True,
) -> AsyncGenerator[dict, None]:
    """Stream completions from OpenRouter using Gemma 4 model."""
    load_dotenv(override=True)
    openrouter_key = (custom_key or os.environ.get("OPENROUTER_API_KEY", "")).strip()
    if not openrouter_key:
        yield {
            "event": "error",
            "data": json.dumps({
                "error": "OpenRouter API Key is not set.",
                "agent": agent
            })
        }
        return

    # Notify the user that we are using OpenRouter
    if show_fallback_notice:
        yield {
            "event": "token",
            "data": json.dumps({
                "token": f"\n> ⚡ **Using OpenRouter (model: `{custom_model or 'google/gemma-4-31b-it:free'}`)...**\n\n",
                "agent": agent,
            }),
        }

    url = "https://openrouter.ai/api/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {openrouter_key}",
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:8080",
        "X-Title": "RepoGraph AI",
    }

    # OpenRouter messages format matches standard OpenAI messages.
    model_id = custom_model or "google/gemma-4-31b-it:free"
    payload = {
        "model": model_id,
        "messages": messages,
        "stream": True,
        "temperature": GEMMA_TEMPERATURE,
        "top_p": GEMMA_TOP_P,
        "max_tokens": 4096,
    }

    start_time = time.monotonic()
    ttft_ms = None
    token_count = 0

    try:
        async with httpx.AsyncClient(timeout=60.0) as http_client:
            async with http_client.stream("POST", url, headers=headers, json=payload) as response:
                if response.status_code != 200:
                    error_text = await response.aread()
                    # Try paid model as fallback if free model is rate-limited, not found, or fails and we didn't force model
                    if not custom_model and response.status_code != 200:
                        payload["model"] = "google/gemma-4-31b-it"
                        async with http_client.stream("POST", url, headers=headers, json=payload) as paid_response:
                            if paid_response.status_code != 200:
                                paid_err = await paid_response.aread()
                                yield {
                                    "event": "error",
                                    "data": json.dumps({
                                        "error": f"OpenRouter API error (paid): {paid_response.status_code} {paid_err.decode('utf-8', errors='replace')}",
                                        "agent": agent
                                    })
                                }
                                return
                            
                            async for line in paid_response.aiter_lines():
                                if not line:
                                    continue
                                if line.startswith("data: "):
                                    data_str = line[6:].strip()
                                    if data_str == "[DONE]":
                                        break
                                    try:
                                        chunk_data = json.loads(data_str)
                                        delta_content = chunk_data["choices"][0]["delta"].get("content", "")
                                        if delta_content:
                                            now = time.monotonic()
                                            if ttft_ms is None:
                                                ttft_ms = int((now - start_time) * 1000)
                                            token_count += 1
                                            yield {
                                                "event": "token",
                                                "data": json.dumps({"token": delta_content, "agent": agent}),
                                            }
                                    except Exception:
                                        pass
                    else:
                        yield {
                            "event": "error",
                            "data": json.dumps({
                                "error": f"OpenRouter API error: {response.status_code} {error_text.decode('utf-8', errors='replace')}",
                                "agent": agent
                            })
                        }
                        return
                else:
                    async for line in response.aiter_lines():
                        if not line:
                            continue
                        if line.startswith("data: "):
                            data_str = line[6:].strip()
                            if data_str == "[DONE]":
                                break
                            try:
                                chunk_data = json.loads(data_str)
                                delta_content = chunk_data["choices"][0]["delta"].get("content", "")
                                if delta_content:
                                    now = time.monotonic()
                                    if ttft_ms is None:
                                        ttft_ms = int((now - start_time) * 1000)
                                    token_count += 1
                                    yield {
                                        "event": "token",
                                        "data": json.dumps({"token": delta_content, "agent": agent}),
                                    }
                            except Exception:
                                pass

            # Emit final stats
            elapsed = time.monotonic() - start_time
            tps = round(token_count / elapsed, 1) if elapsed > 0 else 0
            yield {
                "event": "done",
                "data": json.dumps({
                    "agent": agent,
                    "total_tokens": token_count,
                    "elapsed_ms": int(elapsed * 1000),
                    "tps": tps,
                    "ttft_ms": ttft_ms or 0,
                    "model_used": payload["model"],
                }),
            }
    except Exception as e:
        yield {
            "event": "error",
            "data": json.dumps({"error": f"OpenRouter connection failed: {str(e)}", "agent": agent})
        }


@app.get("/stream")
async def stream_response(
    session_id: str = Query(...),
    user_message: str = Query(...),
    agent: str = Query(default="lead"),
    active_file: Optional[str] = Query(default=None),
    image_b64: Optional[str] = Query(default=None),
    api_key: Optional[str] = Query(default=None),
    api_provider: Optional[str] = Query(default=None),
    model_id: Optional[str] = Query(default=None),
):
    """
    SSE endpoint streaming Gemma 4 tokens.
    """
    # ── Establish Cerebras Client ──
    client = None
    if api_provider == "cerebras" or (not api_provider and api_key):
        key = api_key or os.environ.get("CEREBRAS_API_KEY", "").strip()
        if key:
            client = AsyncCerebras(api_key=key)
    else:
        client = get_cerebras()

    repo_context = sessions.get(session_id, {})
    tmpdir = repo_context.get("tmpdir")

    # Read file content if Explorer agent or file selected
    file_content: Optional[str] = None
    if active_file and tmpdir:
        file_content = read_file_content(tmpdir, active_file)

    system_prompt = build_system_prompt(agent, repo_context)

    if user_message == "__welcome__":
        raw_text = build_welcome_message(repo_context)
    else:
        raw_text = user_message

    user_text = build_user_message(raw_text, active_file, file_content, bool(image_b64))
    messages = build_messages(system_prompt, user_text, image_b64)

    async def event_generator() -> AsyncGenerator[dict, None]:
        token_count = 0
        start_time = time.monotonic()
        ttft_ms: Optional[int] = None

        # Check if user explicitly wants OpenRouter
        if api_provider == "openrouter":
            async for evt in stream_openrouter_generator(
                messages, agent, custom_key=api_key, custom_model=model_id, show_fallback_notice=True
            ):
                yield evt
            return

        # Check if we should fallback to OpenRouter because Cerebras is missing
        openrouter_key = (api_key if api_provider == "openrouter" else None) or os.environ.get("OPENROUTER_API_KEY", "").strip()
        if client is None:
            if openrouter_key:
                async for evt in stream_openrouter_generator(
                    messages, agent, custom_key=openrouter_key, custom_model=model_id, show_fallback_notice=True
                ):
                    yield evt
                return
            else:
                yield {
                    "event": "error",
                    "data": json.dumps({
                        "error": "API Key is not configured. Go to settings and add your Cerebras or OpenRouter Key.",
                        "agent": agent
                    })
                }
                return

        # ── Call Cerebras API ──
        try:
            model_to_use = model_id or GEMMA_MODEL
            stream = await client.chat.completions.create(
                model=model_to_use,
                messages=messages,
                stream=True,
                max_tokens=GEMMA_MAX_TOKENS,
                temperature=GEMMA_TEMPERATURE,
                top_p=GEMMA_TOP_P,
            )

            async for chunk in stream:
                delta = chunk.choices[0].delta
                if delta and delta.content:
                    now = time.monotonic()
                    if ttft_ms is None:
                        ttft_ms = int((now - start_time) * 1000)
                    token_count += 1
                    yield {
                        "event": "token",
                        "data": json.dumps({"token": delta.content, "agent": agent}),
                    }

            # Final stats
            elapsed = time.monotonic() - start_time
            tps = round(token_count / elapsed, 1) if elapsed > 0 else 0
            yield {
                "event": "done",
                "data": json.dumps({
                    "agent": agent,
                    "total_tokens": token_count,
                    "elapsed_ms": int(elapsed * 1000),
                    "tps": tps,
                    "ttft_ms": ttft_ms or 0,
                    "model_used": model_to_use,
                }),
            }

        except Exception as e:
            error_msg = str(e)
            is_model_404 = (
                "404" in error_msg
                or ("model" in error_msg.lower() and "not found" in error_msg.lower())
                or "not_found_error" in error_msg
            )
            # If model is 404 or auth fails, and we didn't force a specific provider, auto-fallback to OpenRouter
            if (is_model_404 or "401" in error_msg or "authentication" in error_msg.lower()) and not api_provider and openrouter_key:
                async for evt in stream_openrouter_generator(
                    messages, agent, custom_key=openrouter_key, custom_model=model_id, show_fallback_notice=True
                ):
                    yield evt
                return

            if "401" in error_msg or "authentication" in error_msg.lower():
                error_msg = "Invalid API Key — please check your settings."
            elif "429" in error_msg:
                error_msg = "Rate limit hit — wait a moment and try again"
            elif is_model_404:
                error_msg = (
                    f"Model '{model_to_use}' not accessible. "
                    "Check your API key, Organization whitelisting, and account status."
                )
            yield {
                "event": "error",
                "data": json.dumps({"error": error_msg, "agent": agent}),
            }
            return

    return EventSourceResponse(event_generator())

    return EventSourceResponse(event_generator())


@app.get("/session/{session_id}")
async def get_session(session_id: str):
    ctx = sessions.get(session_id)
    if not ctx:
        raise HTTPException(status_code=404, detail="Session not found.")
    return {
        "session_id": session_id,
        "repo_name": ctx.get("repo_name"),
        "file_count": ctx.get("file_count"),
        "github_url": ctx.get("github_url"),
    }


# ─────────────────────────────────────────────
# Helpers
# ─────────────────────────────────────────────
async def _cleanup_after(path: str, delay: int):
    await asyncio.sleep(delay)
    shutil.rmtree(path, ignore_errors=True)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
