# Taskora Todo Application

A simple backend Todo API built with Node.js, Express, TypeScript, Sequelize, and PostgreSQL.

## Features

- Create a todo
- List all todos

## Tech Stack

- Node.js
- Express 5
- TypeScript
- Sequelize ORM
- PostgreSQL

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
```

## Getting Started

### Prerequisites

- Node.js
- PostgreSQL

### Installation

```bash
cd backend
npm install
```

### Environment Variables

Create a `.env` file in `backend/` with the following values:

```env
PORT=3000
DATABASE=your_database_name
USER=your_db_user
PASSWORD=your_db_password
HOST=localhost
DB_PORT=5432
```

### Run the Server

```bash
npm start
```

The server starts with `nodemon app.ts` and connects to PostgreSQL on startup.


## Notes

- This repository currently contains the backend service only.
