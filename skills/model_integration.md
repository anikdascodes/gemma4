# Cerebras & OpenRouter Model Integration

This guide details how the backend integrates the **Google Gemma 4 31B** model, including connection configuration, prompt templates, and the automatic fallback system.

---

## 🔌 Connection Flow & Fallback Architecture

To handle cases where a user's Cerebras Cloud API key is active but their Organization ID hasn't yet been whitelisted for the private preview model `gemma-4-31b`, the backend implements a seamless model provider fallback.

```mermaid
flowchart TD
    Start[Request received at /stream] --> CheckCerebras{Cerebras Client available?}
    CheckCerebras -->|Yes| TryCerebras[Call Cerebras API for gemma-4-31b]
    CheckCerebras -->|No| CheckOpenRouter{OpenRouter Key set?}
    
    TryCerebras -->|Success| StreamCerebras[Stream tokens to frontend]
    TryCerebras -->|404 / Whitelist Error| CheckOpenRouter
    
    CheckOpenRouter -->|Yes| TryOpenRouter[Call OpenRouter API for google/gemma-4-31b-it:free]
    CheckOpenRouter -->|No| Error[Raise 503 Service Unavailable]
    
    TryOpenRouter -->|Success| StreamOpenRouter[Stream tokens + inject warning toast]
    TryOpenRouter -->|Failure| Error
```

---

## 📡 Backend Implementation

### Primary: Cerebras Cloud Client
Initializes inside `get_cerebras()` using the SDK:
```python
def get_cerebras() -> Optional[AsyncCerebras]:
    api_key = os.environ.get("CEREBRAS_API_KEY", "").strip()
    if not api_key:
        return None
    return AsyncCerebras(api_key=api_key)
```

### Secondary: OpenRouter Fallback Streaming
When Cerebras is unavailable or whitelisting fails, the system establishes a direct server-sent event (SSE) connection using `httpx.AsyncClient`:
```python
# HTTP headers required by OpenRouter
headers = {
    "Authorization": f"Bearer {openrouter_key}",
    "HTTP-Referer": "http://localhost:8080",
    "X-Title": "RepoGraph AI",
    "Content-Type": "application/json",
}

payload = {
    "model": "google/gemma-4-31b-it:free", # Free tier daily limit model
    "messages": prompt_messages,
    "stream": True,
    "temperature": GEMMA_TEMPERATURE,
    "top_p": GEMMA_TOP_P,
    "max_tokens": GEMMA_MAX_TOKENS,
}
```
The streaming loops through lines, parsing standard JSON-LD data chunks: `data: {...}`.

---

## 🎯 Configuration & Parameters

At the top of `backend/main.py`, you can customize inference hyper-parameters:

```python
# ── Tuning parameters ──
GEMMA_MODEL = "gemma-4-31b"
GEMMA_TEMPERATURE = 0.2  # Set low for deterministic and precise coding answers
GEMMA_TOP_P = 0.9        # Encourages logical consistency
GEMMA_MAX_TOKENS = 4096  # Supports long file generation/refactoring streams
```

To modify default models, add or adjust variables in `backend/.env`:
```ini
CEREBRAS_API_KEY=csk-3rrt9...
OPENROUTER_API_KEY=or-sk-e39...
```

---

## 📝 Agent Prompts Configuration

The prompts are declared as static system templates inside `backend/main.py` depending on the `agent` parameter:

### 1. Lead Orchestrator
Focuses on general structure, repository onboarding, and guiding the user.
- **Instruction:** Keep responses conversational but highly technical. Emphasize codebase scale and structure.

### 2. Symbolic Explorer
Pre-loads directory file tree structure and contents of the active file selected by the user.
- **System context injected:** Inserts the raw file hierarchy, imports, and active file lines into the prompt context prior to calling Gemma 4.

### 3. Refactor Engine
Optimized for clean-code generation.
- **Instruction:** Output unified diffs matching the codebase style. Keep comments inline.

### 4. Mermaid Visualizer
Structured strictly to output syntactically valid Mermaid graphs.
- **Instruction:** Must wrap all diagram logic inside ` ```mermaid ... ``` ` blocks. Use standard flowchart structures (`TD` or `LR`). Avoid invalid characters in block labels.
