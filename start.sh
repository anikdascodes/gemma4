#!/usr/bin/env bash
# RepoGraph AI — Quick Start Script
# Run this from the workspace root: bash start.sh

set -e

WORKSPACE="/media/anik/USB STICK2/gemma4"
BACKEND="$WORKSPACE/backend"
FRONTEND="$WORKSPACE/frontend"

echo ""
echo "╔══════════════════════════════════════════════╗"
echo "║         RepoGraph AI — Dev Server            ║"
echo "╚══════════════════════════════════════════════╝"
echo ""

# Check for CEREBRAS_API_KEY
if [ -z "$CEREBRAS_API_KEY" ]; then
  if [ -f "$BACKEND/.env" ]; then
    export $(grep -v '^#' "$BACKEND/.env" | xargs)
    echo "✓ Loaded .env from backend/"
  else
    echo "⚠  WARNING: CEREBRAS_API_KEY not set."
    echo "   Copy backend/.env.example → backend/.env and add your key."
    echo "   The frontend will still load, but AI streaming won't work."
    echo ""
  fi
fi

# Start FastAPI backend
echo "→ Starting FastAPI backend on http://localhost:8000 ..."
cd "$BACKEND"
"$BACKEND/venv/bin/uvicorn" main:app --host 0.0.0.0 --port 8000 --reload &
BACKEND_PID=$!
echo "  Backend PID: $BACKEND_PID"

# Give backend a moment to start
sleep 2

# Start Vite frontend
echo "→ Starting Vite frontend on http://localhost:5173 ..."
cd "$FRONTEND"
bun run dev &
FRONTEND_PID=$!
echo "  Frontend PID: $FRONTEND_PID"

echo ""
echo "✓ Both servers running."
echo "  Frontend: http://localhost:5173"
echo "  Backend:  http://localhost:8000"
echo "  API Docs: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop both servers."

# Wait and cleanup on exit
cleanup() {
  echo ""
  echo "Stopping servers..."
  kill $BACKEND_PID 2>/dev/null || true
  kill $FRONTEND_PID 2>/dev/null || true
  echo "Done."
}
trap cleanup INT TERM

wait
