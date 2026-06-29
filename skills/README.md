# RepoGraph AI — Skill & Context Center

Welcome to the **Skills Center** for RepoGraph AI. This folder was created specifically to give any future AI agents or developer colleagues full, step-by-step context on how this project is structured, the hackathon context, what we implemented, and how to change or modify elements in the future.

---

## 🏆 Hackathon Context

- **Event:** Cerebras + Google DeepMind Gemma 4 Hackathon (June 2026)
- **Primary Objective:** Build innovative applications utilizing the ultra-fast inference speed of **Cerebras Cloud CS-3** running the **Google Gemma 4 31B** instruction-tuned model.
- **Unique Selling Point (USP):** Codebase analysis at **1,850+ tokens/second** (up to 23x faster than traditional GPU instances), enabling complex multi-agent analysis loops on entire codebases in real-time.
- **Key Constraints:** Must primarily showcase the **Gemma 4 31B** model.

---

## 📁 Skills Index

Explore the following detailed guides to understand specific layers of the system:

1. 🗺 **[System Architecture](file:///media/anik/USB%20STICK2/gemma4/skills/architecture.md)**
   - Understanding the multi-agent orchestration pattern (Lead, Explorer, Refactor, Visualize).
   - Analysis engine, file tree mapping, and backend-frontend SSE communication structure.

2. 🤖 **[Cerebras & OpenRouter Model Integration](file:///media/anik/USB%20STICK2/gemma4/skills/model_integration.md)**
   - Details of the Cerebras client streaming logic.
   - The **OpenRouter Fallback** architecture using standard `httpx.AsyncClient` streaming `google/gemma-4-31b-it:free` or paid tier if Cerebras Org whitelisting is pending.
   - Environmental variables, parameters, and endpoints.

3. 🎨 **[UI/UX Design System](file:///media/anik/USB%20STICK2/gemma4/skills/ui_ux_design.md)**
   - Detailed breakdown of CSS tokens, Tailwind v4 integration, custom utilities (`glow-*`, `glass-card`, `dot-grid-bg`), and micro-animations.
   - Design guidelines for any new dashboards, panels, or components to maintain production-ready premium aesthetics.

4. 🔌 **[Git & Ingestion Diagnostics](file:///media/anik/USB%20STICK2/gemma4/skills/git_operations.md)**
   - Code ingestion flow (Cloning → AST parsing → Symbol indexing).
   - Solution to Git credential prompt hanging (`GIT_TERMINAL_PROMPT=0` and askpass/credential helper bypasses).
   - File size/depth constraints and diagnostics.

---

## 🚀 Dev Commands Cheat Sheet

To run the application locally, you can use the workspace root quick start script:

```bash
# From the root /media/anik/USB STICK2/gemma4
bash start.sh
```

Or run the backend and frontend separately:

### Backend (FastAPI + Python venv)
```bash
cd backend
# Activate virtual environment
source venv/bin/activate
# Run Uvicorn dev server on port 8000
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

### Frontend (Vite + Bun + React + TS)
```bash
cd frontend
# Run development server (bound to port 8080 or fallback)
bun run dev
```

---

## 🔮 Roadmap for Future Changes

If you need to make changes, refer directly to the corresponding markdown file in this folder:
- **To add a new specialized agent:** Modify the agent heuristic in `frontend/src/routes/index.tsx` and the prompt templates in `backend/main.py`. (See **[System Architecture](file:///media/anik/USB%20STICK2/gemma4/skills/architecture.md)**).
- **To tune the model temperature or add more fallbacks:** Update `backend/main.py` config values. (See **[Model Integration](file:///media/anik/USB%20STICK2/gemma4/skills/model_integration.md)**).
- **To add new chart screens or dashboards:** Build components under `frontend/src/components/repograph/` and reference styles in `frontend/src/styles.css`. (See **[UI/UX Design System](file:///media/anik/USB%20STICK2/gemma4/skills/ui_ux_design.md)**).
