# Quick Start

## Requirements

| Tool | Version |
|------|---------|
| **Node.js** | 18 or newer (`node -v`) — must include **npm** |
| **npm** | 9+ (`npm -v`) |
| **Python** | 3.10+ (`python3 --version`) |

### Install Node.js (if `npm` is missing)

Cursor’s built-in terminal may show `node` but **not** `npm`. Install Node properly:

**Option A — Homebrew (macOS):**
```bash
brew install node
# If you see "process has already locked", wait for the other brew install to finish (can take 15–30 min on older Macs)
```

**Option B — Official installer (recommended on macOS 12):**  
Download **LTS** from https://nodejs.org/ and run the installer, then open a **new** Terminal.

Verify:
```bash
node -v   # v18+
npm -v    # must work, not "command not found"
```

## One-time setup

Open Terminal in the project folder:

```bash
cd "/Users/imacslim2015/Desktop/B_PORTFOLIO"
chmod +x scripts/*.sh
npm run setup
```

This installs:
- `backend/venv` + all packages from `backend/requirements.txt`
- `frontend/node_modules` + all packages from `frontend/package.json`
- `.env` files if missing

## Run the project (frontend + backend)

```bash
npm run start
```

| Service | URL |
|---------|-----|
| **Website** | http://localhost:5173 |
| **API** | http://127.0.0.1:5000 |

Press `Ctrl+C` to stop both servers.

## Run separately

**Backend only:**
```bash
npm run dev:backend
```

**Frontend only** (start backend first for contact form & live API data):
```bash
npm run dev:frontend
```

## Windows

```bat
cd B_PORTFOLIO
scripts\setup.bat
scripts\start.bat
```

## If the frontend still fails

1. **Delete and reinstall frontend deps:**
   ```bash
   cd frontend
   rm -rf node_modules package-lock.json
   npm install
   npm run dev
   ```

2. **Check Node version** — must be 18+:
   ```bash
   node -v
   ```

3. **Port in use** — Vite will try the next port (5174, etc.) and print the URL in the terminal.

4. **Build test** (shows exact errors):
   ```bash
   cd frontend
   npm run build
   ```

5. **Backend not required for UI** — the site loads fallback data if the API is down; start the backend for the contact form and live API.

## Deploy

- **Vercel:** Root directory = `frontend`, env `VITE_API_URL` = your Render URL
- **Render:** Root directory = `backend`, start: `gunicorn app:app --bind 0.0.0.0:$PORT`

See `README.md` for full submission checklist.
