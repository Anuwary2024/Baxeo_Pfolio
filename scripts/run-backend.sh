#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT/backend"
if [ ! -d venv ]; then
  echo "Run npm run setup first."
  exit 1
fi
# shellcheck disable=SC1091
source venv/bin/activate
python app.py
