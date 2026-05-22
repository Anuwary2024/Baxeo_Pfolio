# Modern Personal Portfolio — Bakari Mpilikene

**Cloud Computing Assignment 1** — Full-stack personal portfolio with React (Vite) frontend and Flask REST API, deployable to **Vercel** (frontend) and **Render** (backend).

## Student

| Field | Value |
|-------|-------|
| Name | Bakari Mpilikene |
| Title | Data Science Student & AI Developer |
| Location | Dar es Salaam, Tanzania |

## Tech Stack

| Layer | Technologies |
|-------|----------------|
| Frontend | React, Vite, Tailwind CSS v4, Framer Motion, Lucide React, Axios |
| Backend | Python, Flask, Flask-CORS, Gunicorn |
| Deployment | Vercel, Render, GitHub |

## Project Structure

```
B_PORTFOLIO/
├── frontend/          # React + Vite app
│   ├── src/
│   │   ├── components/
│   │   ├── api/
│   │   ├── context/
│   │   └── styles/
│   └── public/
├── backend/           # Flask REST API
│   ├── app.py
│   └── requirements.txt
└── README.md
```

## Features

### Frontend
- Responsive UI with dark mode
- Hero with typing animation and profile image
- About, Skills (progress bars), Qualifications, Projects, Experience
- Contact form (posts to API)
- Download CV button, social links
- Framer Motion animations

### Backend API

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/profile` | Profile + skills |
| GET | `/api/projects` | Portfolio projects |
| GET | `/api/qualifications` | Education |
| GET | `/api/experience` | Work experience |
| POST | `/api/contact` | Contact form JSON body |

## Local Development

### Fastest way (recommended)

```bash
cd B_PORTFOLIO
chmod +x scripts/*.sh    # macOS/Linux, once
npm run setup            # installs backend + frontend dependencies
npm run start            # runs API :5000 and site :5173
```

See **[QUICKSTART.md](./QUICKSTART.md)** for troubleshooting.

### Manual start

**Backend:**

```bash
cd backend
python3 -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
python app.py
```

API runs at `http://127.0.0.1:5000`.

**Frontend:**

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Site runs at `http://localhost:5173`. In local dev, leave `VITE_API_URL` empty — Vite proxies `/api` to the Flask server.

### Optional assets

- Add your photo: `frontend/public/profile.jpg`
- Add your CV: `frontend/public/cv-bakari-mpilikene.pdf`

## Environment Variables

| App | Variable | Example |
|-----|----------|---------|
| Frontend | `VITE_API_URL` | `https://yourapi.onrender.com` |
| Backend | `PORT` | Set by Render automatically |

## Deployment

### GitHub

1. Create a repository and push this project (or separate `frontend` / `backend` repos).
2. Update GitHub and LinkedIn URLs in `backend/app.py` and redeploy.

### Vercel (frontend)

1. Import the `frontend` folder (or monorepo with root `frontend`).
2. Set **Environment Variable**: `VITE_API_URL` = your Render backend URL.
3. Build command: `npm run build`, output: `dist`.

### Render (backend)

1. New **Web Service** → connect repo, root directory `backend`.
2. Build: `pip install -r requirements.txt`
3. Start: `gunicorn app:app --bind 0.0.0.0:$PORT` (or use included `Procfile`).
4. Add `PORT` if required by your plan.

## Submission Checklist

- [ ] Frontend live URL (Vercel)
- [ ] Backend live URL (Render)
- [ ] GitHub repository link(s)
- [ ] Screenshots of deployed site
- [ ] This README / documentation

## Future Improvements

- Admin dashboard, blog, authentication
- Database for contact messages
- AI chatbot assistant, analytics

## License

Academic project — Bakari Mpilikene.
