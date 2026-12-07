# @anacrusis/backend

The API: [Hono](https://hono.dev), run on Node.

`src/app.ts` is the app, and `src/main.ts` serves it with `@hono/node-server` on `PORT`, 3000 unless
set. Every route sits under `/api`: `GET http://localhost:3000/api/health` answers
`{ "status": "ok" }`.

`src/cors` lets the web app call the API from `http://localhost:5173`, and the e2e suite from the
origin it passes in `E2E_WEB_ORIGIN`.
