#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"

if [ ! -d "$ROOT/backend/venv" ]; then
  echo "Backend venv missing. Run: npm run setup"
  exit 1
fi
if [ ! -d "$ROOT/frontend/node_modules" ]; then
  echo "Frontend node_modules missing. Run: npm run setup"
  exit 1
fi

cleanup() {
  echo ""
  echo "Stopping servers..."
  kill "$BACK_PID" "$FRONT_PID" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

echo "==> Starting Flask API on http://127.0.0.1:5000"
cd "$ROOT/backend"
# shellcheck disable=SC1091
source venv/bin/activate
python app.py &
BACK_PID=$!

sleep 2

echo "==> Starting Vite on http://localhost:5173"
cd "$ROOT/frontend"
export PATH="/usr/local/bin:/opt/homebrew/bin:$PATH"
if ! command -v npm &>/dev/null; then
  echo "ERROR: npm not found. Run: brew install node  (or install from nodejs.org)"
  kill "$BACK_PID" 2>/dev/null || true
  exit 1
fi
npm run dev &
FRONT_PID=$!

echo ""
echo "Portfolio running:"
echo "  Frontend: http://localhost:5173"
echo "  Backend:  http://127.0.0.1:5000"
echo "Press Ctrl+C to stop both."
wait
