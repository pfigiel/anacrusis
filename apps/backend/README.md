# @anacrusis/backend

The API: [Hono](https://hono.dev) over Postgres through [Drizzle](https://orm.drizzle.team), run on
Node locally and as a [Neon](https://neon.com) Function in production.

`src/app.ts` is the app. `src/main.ts` serves it with `@hono/node-server` on `PORT`, 3000 unless
set; `src/function.ts` hands it to Neon, configured in `neon.ts`. Every route sits under `/api`:
`GET http://localhost:3000/api/health` answers `{ "status": "ok" }` once the database does.

`src/db` connects to `DATABASE_URL`, and each domain declares its tables in `db/*-table.ts`. Locally
`pnpm dev` starts Postgres from `compose.yaml` and reads `.env.development`; Neon supplies
`DATABASE_URL` in production.

## Auth

[Better Auth](https://better-auth.com), run inside this API rather than as a hosted service, so
users live in our own Postgres and nothing ties sign-in to Neon. It offers email and password, and
Google. `src/auth/auth-server.ts` configures it, `src/auth/db` holds its tables, and every route
under `/api/auth` is its own.

A route that needs a user takes the `signedIn` middleware, which answers 401 without a session and
hands the user over as `context.var.user`; `src/todos` is the example, each user seeing only their
own todos. `src/mailer` sends whatever a user writes to their own address alone, so it cannot relay
mail to anyone else.

The browser never calls this API across origins. The web app proxies `/api` to it — Vite in
development, a rewrite in `apps/web/vercel.ts` once deployed — so the session cookie belongs to the
web app's origin and is first-party, which Safari insists on. That is also why the API has no CORS,
and why `WEB_ORIGIN`, the web app's address, is the base URL Better Auth signs in on.

| Variable                                   | What it is                                                                        |
| ------------------------------------------ | --------------------------------------------------------------------------------- |
| `WEB_ORIGIN`                               | The web app's address, through which the browser reaches this API                 |
| `BETTER_AUTH_SECRET`                       | Signs sessions; changing it signs everyone out                                    |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | The Google OAuth client; without them only Google sign-in fails                   |
| `EMAIL_FROM`                               | Who email comes from, as `Name <address>`                                         |
| `SMTP_HOST`, `SMTP_PORT`                   | The SMTP server email goes to: Brevo once deployed, Mailpit locally               |
| `SMTP_USER`, `SMTP_PASSWORD`               | The login, which Brevo needs and Mailpit does not                                 |
| `PRODUCTION_WEB_ORIGIN`                    | Production's address, through which a pull request's preview signs in with Google |

Google sends a user back only to an address registered with it, and a preview's address is new for
every pull request. So a preview starts Google sign-in through production, which takes the callback
and hands the profile back to the preview, encrypted with the `BETTER_AUTH_SECRET` both share
(Better Auth's `oAuthProxy` plugin).

Locally `.env.development` holds a secret of its own, and `pnpm setup:auth` writes the Google client
into the gitignored `.env.local`. Without it, local Google sign-in fails and everything else works.

A new email-and-password account has to confirm its email before it can sign in, and a forgotten
password is replaced through an emailed link; Google accounts arrive confirmed.

## Email

`src/email` sends it over SMTP, and nothing outside that folder knows who delivers it: callers hand
`sendEmail` an address, a subject and text. [Brevo](https://brevo.com)'s SMTP relay delivers in
production, which needs no domain of our own — the sender is any address confirmed with Brevo once,
such as a Gmail one. Locally and in the e2e suite, [Mailpit](https://mailpit.axllent.org) from
`compose.yaml` takes the same SMTP and keeps every email instead: read development's at
http://localhost:8025, while the suite has its own on 8026 and opens the links in what it receives.

Which server gets the email is configuration alone, so moving to another provider is four variables,
set by `pnpm setup:email` for Brevo.

Brevo's free plan sends 300 a day. Without a domain it rewrites the sender to an `@brevosend.com`
address, and some of that mail lands in spam: worth a domain once real users depend on it.

## Migrations

1. Change a table, then run `pnpm db:generate --name <what-changes>` here to write the SQL into
   `drizzle/`, and commit it.
2. `pnpm dev` applies it locally; CI applies it to Neon before deploying the API.

Generated SQL can be edited before it is committed, as `0001` is to drop the todos that had no owner
before sign-in existed.
