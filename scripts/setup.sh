#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
echo "==> Portfolio setup at $ROOT"

# Backend
echo "==> Backend: Python venv + pip install"
cd "$ROOT/backend"
if ! command -v python3 &>/dev/null; then
  echo "ERROR: python3 is not installed. Install Python 3.10+ and retry."
  exit 1
fi
python3 -m venv venv
# shellcheck disable=SC1091
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
if [ ! -f .env ]; then
  cp .env.example .env
  echo "Created backend/.env"
fi

# Frontend
echo "==> Frontend: npm install"
cd "$ROOT/frontend"
export PATH="/usr/local/bin:/opt/homebrew/bin:$PATH"
if ! command -v npm &>/dev/null; then
  echo ""
  echo "ERROR: npm is not installed or not in PATH."
  echo "Install Node.js 18+ (includes npm), then run setup again:"
  echo "  macOS:  brew install node"
  echo "  Or:     https://nodejs.org/ (LTS installer)"
  echo ""
  echo "After installing, open a NEW terminal and run: npm run setup"
  exit 1
fi
echo "Using node $(node -v) and npm $(npm -v)"
npm install
if [ ! -f .env ]; then
  cp .env.example .env
  echo "Created frontend/.env"
fi

echo ""
echo "Setup complete."
echo "  Start both:  cd $ROOT && npm run start"
echo "  Or backend:  npm run dev:backend"
echo "  Or frontend: npm run dev:frontend"
