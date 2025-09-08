# Café Fausse – COMPLETE (Docker Compose + React + Flask + PostgreSQL)

[![Built with React](https://img.shields.io/badge/Frontend-React-61DAFB.svg)]()
[![API- Flask](https://img.shields.io/badge/API-Flask-000000.svg)]()
[![DB- PostgreSQL](https://img.shields.io/badge/DB-PostgreSQL-336791.svg)]()
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Works on Windows Python 3.13](https://img.shields.io/badge/Python-3.13-success.svg)]()

Elegant fine‑dining site in a **black & gold** theme. Includes **Reservations**, **Newsletter**, **Gallery**, **About**, and **Menu**.  
This repo is **turn‑key** with Docker; local runs also supported.

---

# Café Fausse – COMPLETE (Docker Compose + React + Flask + PostgreSQL)

This project is ready to run **entirely with Docker** (no local Python/Node needed).
You can also run locally (Python 3.13 + Node 18+) if you prefer.

## TL;DR (Recommended: Docker Compose)
```powershell
# in the project root
copy .env.example .env
docker compose up -d --build
# web: http://localhost:5173
# api: http://localhost:5000
```

If port 5432 is busy, edit `.env` → set `POSTGRES_PORT=5433` (and re-run compose).

---

## Manual (no Docker)

### Backend
```powershell
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r .\backend\requirements.txt
python -m backend.app --init-db
python -m backend.app         # http://localhost:5000
```

### Frontend
```powershell
cd frontend
npm install
'VITE_API_BASE_URL=http://localhost:5000' | Out-File -Encoding ascii .env.local
npm run dev                   # http://localhost:5173
```

---

## API
- POST `/api/newsletter/subscribe` → `{ email, name?, phone? }`
- POST `/api/reservations` → `{ time_slot(ISO), guests, name, email, phone? }`
- GET  `/api/reservations/availability?time_slot=YYYY-MM-DDTHH:MM`

Tables: `customers`, `reservations` (unique by `{time_slot, table_number}`). 30 tables total.


---

## Demo Checklist (use for recording)
- [ ] Home page + theme
- [ ] Menu sections + prices
- [ ] Gallery lightbox
- [ ] Newsletter subscribe (show API response)
- [ ] Reservations: success flow
- [ ] Reservations: make enough bookings to hit "fully booked" message
- [ ] About page
- [ ] Responsive view (mobile in DevTools)

## Project Structure
```
.
├─ backend/          # Flask API, SQLAlchemy models, Dockerfile
├─ frontend/         # React + Vite, Dockerfile
├─ docker-compose.yml
├─ .env.example      # copy to .env
├─ LICENSE
└─ .gitignore
```

## Contributing
PRs welcome. Open issues for bugs/ideas.
