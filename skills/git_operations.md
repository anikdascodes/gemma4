# Git & Ingestion Diagnostics

This document details how RepoGraph AI ingests codebases, parses AST trees, and resolves common Git configuration bottlenecks during cloning.

---

## 🛠 Ingestion Pipeline

```
[Ingest Request] 
      │
      ▼
[Inject Git Bypass Env Variables]
      │
      ▼
[Git Clone with Depth=1 / Single Branch]
      │
      ▼
[Scan Tree Recursively] ──► (Ignore .git, node_modules, build artifacts)
      │
      ▼
[Build File Tree Hierarchy] ──► (Compute file count & node tree structure)
      │
      ▼
[Cache Structure in Session]
```

---

## 🛑 Git Prompt Hanging (Critical Fix)

### The Issue
By default, if git clones a private repository, a non-existent repo, or encounters authentication issues, it halts process execution and waits interactively on `stdin` for a username/password or spawns a Git Credential Manager popup. In background workers or API servers, this causes the endpoint thread to hang indefinitely until connection timeout.

### The Solution
When performing git actions, the backend forces environment flags to prevent terminal interactive states. Inside `backend/main.py`'s clone processes:

```python
# Force environment variables for Git child process
env = os.environ.copy()
env["GIT_TERMINAL_PROMPT"] = "0"  # Prevent interactive terminal prompt
env["GIT_ASKPASS"] = "echo"         # Return echo value to satisfy prompt checks
env["GCM_INTERACTIVE"] = "never"   # Stop Git Credential Manager from opening dialogs
```

These parameters ensure that if credential checks fail, Git crashes immediately with exit code `128` instead of hanging. The backend wraps this in a `try...except` and returns a descriptive JSON error structure back to the frontend:

```python
except Exception as e:
    # Captures exit code 128 and returns "Repository is private or does not exist"
```

---

## 📊 AST & File Structure Mapping

The repository's structure is analyzed in `backend/main.py`:

- **Traversal:** A recursive path traversal scans directories.
- **Filtering:** Skips folders matching blacklisted suffixes:
  ```python
  BLACKLIST_DIRS = {".git", "node_modules", "venv", "env", "__pycache__", "build", "dist"}
  ```
- **Language Detection:** Mapped by extension (`.py`, `.ts`, `.tsx`, `.js`, `.jsx`, `.json`, `.md`).
- **Dimming heuristic:** Frontend marks configuration or secondary files as dimmed (`dimmed: true` tag in file tree nodes) so that developers can easily distinguish core logic files from metadata config files in the Explorer Tree.

---

## 🔮 Ingestion Diagnostics checklist

If a repository fails to load:
1. **Check Public Access:** Verify the repository is public and accessible without keys.
2. **Review Terminal Logs:** Check the FastAPI terminal stdout/stderr for exact `git clone` return codes.
3. **Storage Quota:** Verify there is sufficient space under `/tmp` to host local checkouts.
4. **Git Path:** Ensure the `git` binary is available on the system PATH where the backend runs.
