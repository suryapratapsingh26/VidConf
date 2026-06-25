# Zoom Clone

A production-minded video conferencing app built with Next.js 15, TypeScript, Tailwind CSS, FastAPI, SQLAlchemy, SQLite, Axios, React Context, and Jitsi Meet.

## Features

- Zoom-style dashboard with quick actions, upcoming meetings, and recent meetings
- Instant meeting creation with generated meeting IDs and invite links
- Join flow with backend validation and participant creation
- Schedule flow persisted in SQLite
- Jitsi Meet embedded meeting rooms using `@jitsi/react-sdk`
- Participant tracking, leave meeting, and end meeting API actions
- Seed data on API startup
- Deployment-ready layout for Vercel frontend and Render backend

## Local Development

### Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

The API runs at `http://localhost:8000` and creates `database.db` automatically.

### Frontend

```bash
cd frontend
npm install
copy .env.example .env.local
npm run dev
```

The frontend runs at `http://localhost:3000`.

## Environment

Backend:

```bash
FRONTEND_URL=http://localhost:3000
CORS_ORIGINS=http://localhost:3000,https://*.vercel.app
DATABASE_URL=sqlite:///./database.db
```

Frontend:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## API

- `POST /api/meetings/instant`
- `POST /api/schedule`
- `GET /api/meetings/upcoming`
- `GET /api/meetings/recent`
- `GET /api/meetings/{meeting_id}`
- `POST /api/meetings/{meeting_id}/join`
- `GET /api/meetings/{meeting_id}/participants`
- `PATCH /api/participants/{id}/leave`
- `PATCH /api/meetings/{meeting_id}/end`

## Deployment

Deploy `frontend/` to Vercel and set `NEXT_PUBLIC_API_URL` to the Render API URL plus `/api`.

Deploy `backend/` to Render with:

```bash
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port $PORT
```
