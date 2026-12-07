# @anacrusis/backend

The API: [Hono](https://hono.dev) over Postgres through [Drizzle](https://orm.drizzle.team), run on
Node locally and as a [Neon](https://neon.com) Function in production.

`src/app.ts` is the app. `src/main.ts` serves it with `@hono/node-server` on `PORT`, 3000 unless
set; `src/function.ts` hands it to Neon, configured in `neon.ts`. Every route sits under `/api`:
`GET http://localhost:3000/api/health` answers `{ "status": "ok" }` once the database does.

`src/db` connects to `DATABASE_URL`, and each domain declares its tables in `db/*-table.ts`. Locally
`pnpm dev` starts Postgres from `compose.yaml` and reads `.env.development`; Neon supplies
`DATABASE_URL` in production.

`src/cors` lets one origin call the API: `WEB_ORIGIN`, the web app's address.

## Migrations

1. Change a table, then run `pnpm db:generate --name <what-changes>` here to write the SQL into
   `drizzle/`, and commit it.
2. `pnpm dev` applies it locally; CI applies it to Neon before deploying the API.
