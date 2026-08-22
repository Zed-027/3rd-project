# 3rd-project

A small **task tracker** web application used to exercise the project's
development environment end to end. It has an Express JSON API backed by an
in-memory store and a dependency-free vanilla-JS frontend.

## Requirements

- Node.js `>=20` (developed against Node 22)
- npm

## Getting started

```bash
npm ci        # install dependencies from the lockfile
npm run dev   # start the dev server with auto-reload on http://localhost:3000
```

Then open http://localhost:3000 and add, complete, and delete tasks.

## Available scripts

| Command        | Description                                          |
| -------------- | ---------------------------------------------------- |
| `npm start`    | Start the server (`node src/server.js`).             |
| `npm run dev`  | Start the server with `--watch` auto-reload.         |
| `npm test`     | Run the API test suite (`node --test`).              |
| `npm run lint` | Lint the project with ESLint.                        |

The server listens on `PORT` (default `3000`) and `HOST` (default `0.0.0.0`).

## API

| Method   | Path              | Description                        |
| -------- | ----------------- | ---------------------------------- |
| `GET`    | `/api/health`     | Health check (`{ "status": "ok" }`). |
| `GET`    | `/api/tasks`      | List all tasks.                    |
| `POST`   | `/api/tasks`      | Create a task (`{ "title": "…" }`).  |
| `PATCH`  | `/api/tasks/:id`  | Toggle a task's `done` flag.       |
| `DELETE` | `/api/tasks/:id`  | Delete a task.                     |

## Project layout

```
src/        Express app (app.js) and server entrypoint (server.js)
public/     Static frontend (index.html, styles.css, app.js)
test/       API tests (node:test + supertest)
```

## Cloud Agent environment

`.cursor/environment.json` installs dependencies with `npm ci` and runs the dev
server (`npm run dev`) in a persistent terminal so the app is available while an
agent works.
