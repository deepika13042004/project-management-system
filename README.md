# Project Management System

A simple full-stack project management system built for a fresher-level assignment.

## What is implemented

- Project listing with status, progress and budget tracking
- Task creation and status update per project
- Priority, due date, assignee support for tasks
- Project dashboard view with progress summaries
- REST API backend using Node.js / Express
- PostgreSQL database for projects, tasks and team members
- Angular frontend for UI and interactions

## Prioritized features

Implemented core features for a working MVP:
1. Project list and dashboard
2. Task management with assignee, priority, due dates, and status
3. Basic project details and task board view
4. PostgreSQL schema and API routes for projects, tasks, and users

## Folder structure

- `backend/` - Node.js API server
- `frontend/` - Angular application
- `backend/db/init.sql` - database schema and sample data
- `ER-Diagram.md` - entity relationship diagram
- `postman_collection.json` - API requests for testing

## Setup

### Backend

1. Install dependencies:

```bash
cd backend
npm install
```

2. Create a PostgreSQL database and user.
3. Copy `.env.example` to `.env` and set your values.
4. Run database initialization:

```bash
psql -f backend/db/init.sql
```

5. Start the backend:

```bash
npm start
```

### Frontend

1. Install dependencies:

```bash
cd frontend
npm install
```

2. Start the Angular app:

```bash
npm start
```

3. Open `http://localhost:4200` in your browser.

## Notes

- The app is built as a simple MVP to demonstrate project/task management flows.
- Use the Postman collection in `postman_collection.json` to test API endpoints.
