# Taskora Todo Application

A full-stack Todo app with a **React + Vite (TypeScript)** frontend and a **Node.js/Express + TypeScript + Sequelize + PostgreSQL** backend.

## Features

- List todos (`GET /todos`)
- Create a todo (modal form)
- Edit a todo (modal form, prefilled)
- Delete a todo (trash icon on each card)
- Responsive UI with a shared color palette (teal/neutral)

## Tech Stack

**Frontend**
- React 19, TypeScript
- Vite 8
- ESLint

**Backend**
- Node.js, Express 5
- TypeScript
- Sequelize ORM
- PostgreSQL
- CORS, dotenv

## Project Structure

```text
taskora-todo-application/
  backend/
    app.ts
    config/
      sequelize.ts
    src/
      controllers/
      models/
      routes/
      services/
      types/
  frontend/
    src/
      components/
      pages/
      services/
      types/
    vite.config.ts
  README.md
```

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- PostgreSQL

### Clone the repository

```bash
git clone https://github.com/shaik-mahammad-rafi01/taskora-todo-application.git
cd taskora-todo-application
```

## Backend setup

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
DATABASE=your_database_name
USER=your_db_user
PASSWORD=your_db_password
HOST=localhost
DB_PORT=5432
```

Start the backend (development, via nodemon):

```bash
npm start
```

The API listens on `http://localhost:5000` (or your `PORT`). On startup the app authenticates to the database and runs `sequelize.sync()`.

## Frontend setup

```bash
cd frontend
npm install
npm run dev
```

Vite dev server proxies `/todos` requests to `http://localhost:5000` (see `frontend/vite.config.ts`). Open the URL shown in the terminal (usually `http://localhost:5173`).

### Frontend scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check (`tsc -b`) and production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## API (current)

Base path (mounted in backend): `/todos`

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/todos/` | List all todos |
| `POST` | `/todos/` | Create a todo (`{ "title": string, "isCompleted": boolean }`) |
| `PUT` | `/todos/update/:id` | Update a todo (at least one of `title`, `isCompleted`) |
| `DELETE` | `/todos/delete/:id` | Delete a todo |

`GET /` (root) returns a simple health message: “Server is started”.

## Notes

- Ensure PostgreSQL is running and credentials in `.env` are correct before starting the backend.
- If you change the backend port, update the Vite proxy in `frontend/vite.config.ts` to match.
