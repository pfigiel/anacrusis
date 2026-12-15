# anacrusis

The base new projects start from: the workspace, its tooling and the [coding standards](CLAUDE.md)
they share. Out of the box it is a todo list behind sign-in, email and password or Google, small
enough to read in one sitting and touching every layer: the web app, the API, the database and the
deploys.

One pnpm workspace run through turbo:

| Package                                              | What it is                                 |
| ---------------------------------------------------- | ------------------------------------------ |
| [`apps/web`](apps/web)                               | The application — Vite, React, TanStack    |
| [`apps/backend`](apps/backend)                       | The API — Hono, Drizzle, Better Auth       |
| [`apps/e2e`](apps/e2e)                               | End-to-end tests — Playwright              |
| [`packages/eslint-config`](packages/eslint-config)   | Shared ESLint presets and rules of our own |
| [`packages/postcss-config`](packages/postcss-config) | Shared PostCSS plugins                     |
| [`packages/tsconfig`](packages/tsconfig)             | Shared TypeScript presets                  |

Coding standards are in [CLAUDE.md](CLAUDE.md), which Claude Code loads automatically.

## Prerequisites

- [**nvm**](https://github.com/nvm-sh/nvm#installing-and-updating) — manages Node versions.
- [**Node**](https://nodejs.org) — the version in [`.nvmrc`](.nvmrc), which `nvm use` installs.
- [**pnpm**](https://pnpm.io/installation) — the version pinned as `packageManager` in
  [`package.json`](package.json).
- [**Docker**](https://docs.docker.com/get-docker/) — runs the local Postgres the API connects to,
  and Mailpit, which catches its email; keep it running for `pnpm dev`, `pnpm e2e` and every commit.

## Getting started

1. `nvm use`
2. `pnpm install` — also installs the git hooks below.
3. `pnpm dev` — serves the app at http://localhost:5173 and the API at http://localhost:3000
   (`GET /api/health`), starting the local Postgres in Docker first.

## Commands

Every task runs through turbo, so it covers each package that defines it.

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `pnpm dev`        | Runs each package's dev server                 |
| `pnpm build`      | Builds every package                           |
| `pnpm preview`    | Builds, then serves the build                  |
| `pnpm e2e`        | End-to-end tests                               |
| `pnpm lint`       | ESLint                                         |
| `pnpm lint:css`   | Stylelint over every CSS file                  |
| `pnpm type:check` | `tsc --noEmit`                                 |
| `pnpm knip`       | Reports unused files, exports and dependencies |
| `pnpm deps:audit` | Fails on a high or critical advisory           |
| `pnpm format`     | Prettier, writing in place                     |

## What runs without you asking

- **On commit** — Prettier, Stylelint, ESLint, `type:check` and `knip` over what you staged, then
  `pnpm e2e`.
- **On push** — `deps:audit`.
- **On a pull request** — Prettier, ESLint, Stylelint, `type:check`, `knip`, the build and the e2e
  suite, in [CI](.github/workflows/ci.yml), then a preview: the API on a Neon database branch of its
  own, and the web app on Vercel calling it.
- **On a push to `main`** — the same checks, then the database migrated and the API and web app
  deployed to production.

## Setting up a new project

Every step a tool can take lives in a script under [`scripts/setup`](scripts/setup); this list holds
their order and the steps no script can take. Each script sets state rather than toggling it, so
running one again is safe and brings back whatever drifted.

1. Create an empty GitHub repository and add it as the `origin` remote.
2. Sign `gh` in to an account that administers the repository, and run `pnpm setup:github`. It
   allows only merge commits, taking their subject from the pull request's title and their body from
   its description, turns on auto-merge, and makes `main` accept only commits that passed CI.
3. Run `pnpm setup:vercel` and answer what it asks: a Vercel sign-in in the browser, the team to own
   the project, and a token you create in the Vercel dashboard for GitHub Actions to deploy with. It
   creates the Vercel project for the web app and gives GitHub Actions the secrets to deploy it: a
   preview for every pull request, production from `main`.
4. Run `pnpm setup:neon` and answer what it asks: a Neon sign-in in the browser and, the first time,
   the region. It creates the Neon project with the database and gives GitHub Actions the secrets to
   migrate and deploy the API: production from `main`, and for every pull request a preview on a
   database branch of its own, which the web app's preview calls and which goes when the pull
   request closes.
5. Run `pnpm setup:auth` and follow it, before the first push that deploys: the API will not deploy
   without what it sets. It gives the API a secret to sign sessions with, then asks for:
   - a [Brevo](https://brevo.com) API key, for sending email, and the address it sends from. One
     Brevo account serves every app, so reuse its key; one allowed only to send email is enough. The
     address must be a sender confirmed in Brevo, and the script sends it a test email before saving
     anything. Brevo's IP blocking has to be off, at https://app.brevo.com/security/authorised_ips:
     the API sends from Neon, whose addresses are not fixed.
   - a Google OAuth client for Google sign-in, made in the Google Cloud console by steps the script
     prints: Google has no API for it.

   Running it again keeps whatever you choose not to replace.
