# RepoGraph AI

RepoGraph AI is a local, multi-agent codebase analysis and architecture visualization dashboard. It clones public Git repositories, parses abstract syntax trees (AST) to build symbol graphs, and coordinates four distinct runner agents to explore codebase syntax, propose refactoring diffs, and render interactive Mermaid diagrams.

The system uses **Google Gemma 4 (31B)** running on **Cerebras Cloud CS-3** to achieve token streaming speeds up to **1,850 tokens/second** (with transparent fallback to OpenRouter's Gemma 4 endpoint).

---

## Architecture & Agent Roles

RepoGraph routes developer queries dynamically to one of four specialized execution prompts:

1.  **Lead Orchestrator (`lead`):** Coordinates multi-step operations, maps entry points, and provides high-level codebase onboarding.
2.  **Symbolic Explorer (`explorer`):** Inspects syntax trees, resolving class methods, function scopes, and file-to-file import relationships.
3.  **Refactor Engine (`refactor`):** Synthesizes performance optimizations, clean-code adjustments, and exports unified diff blocks.
4.  **Mermaid Visualizer (`visualize`):** Converts logical flows, component relationships, or uploaded UI wireframes into rendering instructions.

---

## Technical Features

*   **Interactive Visual Canvas:** A zoom-and-pan canvas that compiles and renders Markdown Mermaid syntax blocks into styled dark-theme diagrams in real-time.
*   **AST Code Explorer:** A dynamic file tree sidebar that highlights source files (Python, TypeScript, JavaScript) and dims secondary config metadata.
*   **Performance Telemetry:** Tracks and displays live tokens-per-second, time-to-first-token (TTFT), and token count statistics.
*   **Local Ingestion Pipeline:** Uses isolated clone parameters to avoid terminal credential-prompt hanging when encountering private or invalid repositories.
*   **Custom Settings Panel:** Adjust API keys, choose inference providers (Cerebras Cloud vs OpenRouter), or specify target models directly from the frontend UI.

---

## Setup & Local Installation

### Prerequisites
*   Python 3.10+
*   NodeJS / Bun
*   Git CLI

### 1. Environment Configuration
Create a `.env` file inside the `backend/` directory:
```bash
cp backend/.env.example backend/.env
```
Add your API keys to `backend/.env`:
```ini
CEREBRAS_API_KEY=your_key_here
OPENROUTER_API_KEY=your_optional_fallback_key_here
```

### 2. Execution
Run the quickstart orchestration script in the root directory:
```bash
bash start.sh
```
This boots:
*   The FastAPI API server at `http://localhost:8000`
*   The Vite development server at `http://localhost:5173`

---

## Directory Structure

```
├── backend/               # FastAPI server and AST parser
│   ├── main.py            # API entry point and streaming controllers
│   └── requirements.txt   # Python dependency manifest
├── frontend/              # React (TypeScript) + Tailwind v4 client
│   ├── src/
│   │   ├── components/    # File tree, chat panes, settings modals, and canvas controllers
│   │   ├── routes/        # Page orchestrators
│   │   └── styles.css     # OKLCH design variables and animations
│   └── package.json       # Frontend dependencies and dev scripts
├── skills/                # Core development context guides
└── start.sh               # Local launch script
```
