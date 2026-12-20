#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

cleanup() {
  echo "Stopping AI Quota Saver..."
  kill "${BACKEND_PID:-}" "${FRONTEND_PID:-}" "${TRAY_PID:-}" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

echo "Starting AI Quota Saver Backend (127.0.0.1:8000)..."
(cd "$ROOT_DIR/backend" && python3 -m uvicorn app.main:app --host 127.0.0.1 --port 8000) &
BACKEND_PID=$!

sleep 2

echo "Starting AI Quota Saver Frontend (127.0.0.1:5173)..."
(cd "$ROOT_DIR/frontend" && npm run preview -- --host 127.0.0.1 --port 5173) &
FRONTEND_PID=$!

echo "Starting AI Quota Saver Tray Widget..."
(cd "$ROOT_DIR" && python3 tray_widget/tray_app.py) &
TRAY_PID=$!

echo ""
echo "AI Quota Saver is running:"
echo "  Dashboard:     http://127.0.0.1:5173/"
echo "  Backend API:   http://127.0.0.1:8000/healthz"
echo "  Session token: $ROOT_DIR/backend/data/.session_token"
echo "Press Ctrl+C to stop all services."

wait
