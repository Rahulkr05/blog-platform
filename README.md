# Blog Platform

A full-stack blogging platform where writers can sign up, publish posts, and browse articles from the community. Built with **React + Vite** on the frontend and **FastAPI + PostgreSQL** on the backend.

**Live demo:** https://blog-platform-dun-nu.vercel.app

## Features

- User signup and login with JWT authentication
- Create, edit, and delete your own posts (other users' posts are protected)
- Browse all posts on the home page
- Search posts by title, content, or author
- Writers directory, with a "View posts" link that filters posts by author
- Responsive UI styled with Tailwind CSS

## Tech Stack

| Layer    | Technologies                                                      |
| -------- | ----------------------------------------------------------------- |
| Frontend | React 19, Vite, React Router, Axios, Tailwind CSS v4, Lucide icons |
| Backend  | FastAPI, SQLAlchemy, Pydantic, python-jose (JWT), Werkzeug         |
| Database | PostgreSQL                                                         |
| Tooling  | uv (Python), npm, ESLint                                           |
| Hosting  | Vercel (frontend)                                                  |

## Project Structure

```
blog-platform/
├── backend/
│   ├── main.py          # App entry point, CORS, router registration
│   ├── config.py        # Environment settings
│   ├── database.py      # SQLAlchemy engine and session
│   ├── models.py        # User and Post tables
│   ├── schemas.py       # Pydantic request/response models
│   ├── auth.py          # /signup/ and /login/
│   ├── utils.py         # JWT creation and current-user dependency
│   └── routers/
│       ├── posts.py     # Post CRUD
│       └── users.py     # Writers list
└── frontend/
    └── src/
        ├── api/         # Axios client and endpoint helpers
        ├── components/  # Navbar, PostCard, PostModal, DeleteModal
        ├── context/     # AuthContext (login state)
        └── pages/       # Home, Writers, Login, Signup
```

## Getting Started

### Prerequisites

- Python 3.13 and [uv](https://docs.astral.sh/uv/)
- Node.js 20+ and npm
- A running PostgreSQL database

### 1. Clone the repository

```bash
git clone https://github.com/Rahulkr05/blog-platform.git
cd blog-platform
```

### 2. Backend setup

```bash
cd backend
uv sync
```

Create a `backend/.env` file:

```env
SECRET_KEY=replace-with-a-long-random-string
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/blog_db
```

Start the API server:

```bash
uv run uvicorn main:app --reload
```

The API runs at http://localhost:8000. Tables are created automatically on startup. Interactive docs are available at http://localhost:8000/docs.

### 3. Frontend setup

```bash
cd frontend
npm install
```

Optionally create a `frontend/.env` file (defaults to `http://localhost:8000`):

```env
VITE_API_URL=http://localhost:8000
```

Start the dev server:

```bash
npm run dev
```

The app runs at http://localhost:5173.

## Environment Variables

**Backend (`backend/.env`)**

| Variable                      | Required | Description                         |
| ----------------------------- | -------- | ----------------------------------- |
| `SECRET_KEY`                  | Yes      | Secret used to sign JWT tokens      |
| `DATABASE_URL`                | Yes      | PostgreSQL connection string        |
| `ALGORITHM`                   | No       | JWT algorithm (default `HS256`)     |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | No       | Token lifetime (default `30`)       |

**Frontend (`frontend/.env`)**

| Variable       | Required | Description                                  |
| -------------- | -------- | -------------------------------------------- |
| `VITE_API_URL` | No       | Backend base URL (default `http://localhost:8000`) |

## API Endpoints

| Method | Endpoint         | Auth | Description                |
| ------ | ---------------- | ---- | -------------------------- |
| POST   | `/signup/`       | No   | Register a new user        |
| POST   | `/login/`        | No   | Log in and receive a JWT   |
| GET    | `/posts/`        | No   | List all posts             |
| POST   | `/posts/`        | Yes  | Create a post              |
| PUT    | `/posts/{id}/`   | Yes  | Update your own post       |
| DELETE | `/posts/{id}/`   | Yes  | Delete your own post       |
| GET    | `/users/`        | No   | List all writers           |

Protected routes expect an `Authorization: Bearer <token>` header.

## Deployment

- **Frontend:** deployed on Vercel. `vercel.json` rewrites all routes to `index.html` so client-side routing works. Set `VITE_API_URL` to your deployed backend URL.
- **Backend:** deploy to any host that runs FastAPI (Render, Railway, etc.) and set `SECRET_KEY` and `DATABASE_URL`. Add your frontend's URL to the CORS `allow_origins` list in `backend/main.py`.
