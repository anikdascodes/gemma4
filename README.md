# RepoGraph AI ⟁

> Multi-Agent, Multimodal Codebase Analyzer and Architecture Visualizer. Mapped at **1,850 tokens/second** using Cerebras Cloud + Google DeepMind Gemma 4.

RepoGraph AI is a production-grade multi-agent codebase analyzer. It digests public GitHub repositories, builds an AST symbol mapping, and spins up an interactive swarm of four specialized Gemma 4 agents to explore, refactor, and render architectural dependencies in real-time.

---

## ⚡ The Inference Speed Advantage

Cerebras Cloud CS-3 wafer-scale silicon generates Gemma 4 31B instruction tokens at **1,850 tok/s**—up to **23× faster** than standard GPU instances. Analysis that takes minutes on other models streams instantly to your screen.

---

## 🤖 The Swarm Agents

1.  **Lead Orchestrator (`lead`):** Mapped as the entry-point router, managing onboarding manifests and task dispatch logs.
2.  **Symbolic Explorer (`explorer`):** Inspects syntax structures, extracting function scopes, class methods, and import hierarchies.
3.  **Refactor Engine (`refactor`):** Diagnoses code smells and generates clean, modular refactor recommendations and unified diffs.
4.  **Mermaid Visualizer (`visualize`):** Converts codebase components, sequences, and layout schemas into interactive graphs.

---

## ✨ Features

-   🎨 **Dark Mermaid Canvas:** Interactive, zoomable, and draggable canvas that automatically renders architecture maps styled in dark-theme colors.
-   ⚡ **Speedometer Badge:** Tracks live tokens-per-second and time-to-first-token (TTFT) metrics in real-time.
-   📋 **Copy-to-Clipboard:** Code blocks in chat responses include a copy button with instant animation indicators.
-   📸 **Multimodal Ingestion:** Paste screenshots of database schemas or UI mocks directly into chat; Gemma 4 vision constructs the code representation.
-   🛠 **Interactive Suggestions:** Chat empty-state chips suggest quick-start actions for rapid code exploration.

---

## 🚀 Local Quick Start

Clone this repository and run the startup script at the workspace root:

```bash
# Set your environment variables
export CEREBRAS_API_KEY="your-cerebras-key"
# (Optional) Fallback to OpenRouter key if whitelisting is pending
export OPENROUTER_API_KEY="your-openrouter-key"

# Launch both servers (Backend on :8000, Frontend on :5173)
bash start.sh
```

---

## 🌐 Netlify Deployment (Frontend Settings)

To host the static frontend on **Netlify**, users can configure credentials dynamically on-the-fly without changing backend source files:

1.  Open the frontend deployment in your browser.
2.  Click the **Settings (⚙️)** gear icon next to "agents online" in the navigation bar.
3.  Select your preferred **API Provider** in the dropdown:
    -   **Default:** Uses keys configured in the backend `.env` variables.
    -   **Cerebras Cloud:** Enter your custom Cerebras key and target `gemma-4-31b`.
    -   **OpenRouter:** Enter your custom OpenRouter key and target `google/gemma-4-31b-it:free`.
4.  Click **Save Changes**. The frontend client will route all streaming chats using your custom credentials.

---

## 📁 Repository Structure

```
├── backend/               # FastAPI Server (clones git repos and extracts AST)
│   ├── main.py            # API routes and streaming generators
│   └── requirements.txt   # Python dependencies
├── frontend/              # TanStack Start App (React + TS + Tailwind v4)
│   ├── src/
│   │   ├── components/    # AgentAvatar, Canvas, Chat, FileTree, SettingsModal
│   │   ├── routes/        # App entry point page
│   │   └── styles.css     # OKLCH tokens, utilities, and animations
│   └── package.json       # Node package configurations
├── skills/                # Documentation Center for handovers
└── start.sh               # Root orchestration launch script
```
