#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$ROOT_DIR/backend"
FRONTEND_DIR="$ROOT_DIR/frontend"
VENV_DIR="$BACKEND_DIR/.venv"

# Pick python executable (python3 on Linux/macOS, python on Windows Git Bash)
if command -v python3 >/dev/null 2>&1; then
  SYS_PY="python3"
else
  SYS_PY="python"
fi

# 1. Create Python virtual environment and install backend dependencies if needed
if [ ! -d "$VENV_DIR" ]; then
  echo "Creating Python virtual environment in $VENV_DIR..."
  "$SYS_PY" -m venv "$VENV_DIR"
fi

if [ -x "$VENV_DIR/Scripts/python.exe" ]; then
  VENV_PY="$VENV_DIR/Scripts/python.exe"
else
  VENV_PY="$VENV_DIR/bin/python"
fi

echo "Ensuring backend dependencies are installed..."
"$VENV_PY" -m pip install -q -r "$BACKEND_DIR/requirements.txt"

# 2. Install frontend dependencies and build if needed
if [ ! -d "$FRONTEND_DIR/node_modules" ]; then
  echo "Installing frontend dependencies..."
  (cd "$FRONTEND_DIR" && npm install)
fi

if [ ! -d "$FRONTEND_DIR/dist" ]; then
  echo "Building frontend production bundle..."
  (cd "$FRONTEND_DIR" && npm run build)
fi

cleanup() {
  echo "Stopping AI Quota Saver..."
  kill "${BACKEND_PID:-}" "${FRONTEND_PID:-}" "${TRAY_PID:-}" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

echo "Starting AI Quota Saver Backend (127.0.0.1:8000)..."
(cd "$BACKEND_DIR" && "$VENV_PY" -m uvicorn app.main:app --host 127.0.0.1 --port 8000) &
BACKEND_PID=$!

sleep 2

echo "Starting AI Quota Saver Frontend (127.0.0.1:5173)..."
(cd "$FRONTEND_DIR" && npm run preview -- --host 127.0.0.1 --port 5173) &
FRONTEND_PID=$!

echo "Starting AI Quota Saver Tray Widget..."
(cd "$ROOT_DIR" && "$VENV_PY" tray_widget/tray_app.py) &
TRAY_PID=$!

echo ""
echo "AI Quota Saver is running:"
echo "  Dashboard:     http://127.0.0.1:5173/"
echo "  Backend API:   http://127.0.0.1:8000/healthz"
echo "  Session token: $BACKEND_DIR/data/.session_token"
echo "Press Ctrl+C to stop all services."

wait
