# BAKARI O. SEIPH — Portfolio

Full-stack portfolio: **React (Vite)** frontend + **Flask** API. Deploy frontend on **Vercel**, backend on **Render**.

## Project structure

```
B_PORTFOLIO/
├── frontend/          # React app (deploy this folder to Vercel)
│   ├── public/        # Images, CV, certificates
│   └── src/
├── backend/           # Flask API (deploy this folder to Render)
│   ├── app.py
│   ├── requirements.txt
│   └── Procfile
├── scripts/           # Local dev helpers (optional)
└── render.yaml        # Render blueprint
```

## Deploy

### 1. GitHub

```bash
git init
git add .
git commit -m "Portfolio ready for deployment"
git remote add origin YOUR_REPO_URL
git push -u origin main
```

Do **not** commit `.env` files — only `.env.example`.

### 2. Vercel (frontend)

- Root directory: `frontend`
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_API_URL` = your Render API URL (e.g. `https://your-api.onrender.com`)

### 3. Render (backend)

- Root directory: `backend`
- Build: `pip install -r requirements.txt`
- Start: `gunicorn app:app --bind 0.0.0.0:$PORT`

Or use the included `render.yaml`.

## Local development

```bash
# Backend
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python app.py

# Frontend (new terminal)
cd frontend
npm install
cp .env.example .env
npm run dev
```

Or from project root: `npm run setup` then `npm run start`

## Edit content

| What | Where |
|------|--------|
| Social links | `frontend/src/config/site.js` → `SOCIAL_ACCOUNTS` |
| API data (profile, projects, etc.) | `backend/app.py` |
| Profile photo | `frontend/public/profile-photo.png` |
| Project images | `frontend/public/projects/` |

## API

| Method | Route |
|--------|--------|
| GET | `/api/profile` |
| GET | `/api/projects` |
| GET | `/api/qualifications` |
| GET | `/api/experience` |
| POST | `/api/contact` |

---

**BAKARI O. SEIPH** — Data Science Student & AI Developer · Dar es Salaam, Tanzania
