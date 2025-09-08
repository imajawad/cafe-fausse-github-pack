# Submission Notes

**Project:** Café Fausse – Web Application (React + Flask + PostgreSQL)  
**How to run quickly:**

```bash
copy .env.example .env
docker compose up -d --build
# Frontend: http://localhost:5173
# API:      http://localhost:5000
```

## Features (aligned to SRS)
- Pages: Home, Menu, Reservations, About, Gallery
- Theme: Black & Gold, responsive (Flexbox + Grid)
- Gallery with lightbox + awards & reviews
- Newsletter signup (validates email, persisted in DB)
- Reservation system:
  - Inputs: time slot (ISO), guests, name, email (phone optional)
  - 30 table capacity; checks availability; random table assignment
  - Unique constraint on (time_slot, table_number)

## Tech Decisions
- React + Vite for fast dev and small prod bundle.
- Flask + SQLAlchemy for simple, readable API + models.
- PostgreSQL as required; SQLAlchemy URL uses `+psycopg` (v3) for Python 3.13 support.
- Docker Compose orchestrates DB, API, and static frontend.

## AI Tooling Used
- Used an AI assistant to scaffold React pages, Flask API & models, CSS theme, and Dockerfiles.
- Iteratively adjusted dependency pins (switched to `psycopg[binary]`), added `/` API route for friendlier health checks, and authored README/SUBMISSION docs.

## Demo Script
1) Open Home → show theme.
2) Menu → scroll categories.
3) Gallery → click image (lightbox).
4) Newsletter → submit an email → show success.
5) Reservations → pick a date/time → make a booking → show confirmation.
6) Re‑book same slot repeatedly until “fully booked” message.
7) About page → founders/story.
8) Show responsiveness in DevTools.
