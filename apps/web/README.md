# @anacrusis/web

The application: Vite, React, TanStack Router and Query, with components from
[`@anacrusis/ui-kit`](../../packages/ui-kit).

Setup and commands are in the [workspace README](../../README.md); where a new file goes is in
[CLAUDE.md](../../CLAUDE.md#domains).

## Layout

| Path                     | What lives there                                                      |
| ------------------------ | --------------------------------------------------------------------- |
| `src/features`           | The product, one folder per domain                                    |
| `src/api`                | Requests to the API, shared by every feature                          |
| `src/routes`             | Routing only — a path, its params, what loads before a screen renders |
| `src/locales`            | Merges each domain's catalogs into one per locale                     |
| `src/App.tsx`            | The providers every screen sits inside                                |
| `src/routing/router.tsx` | The router                                                            |

`src/features/shell` frames every screen in ui-kit's `AppShell`: a header over the content and, once
signed in, a sidebar linking the pages. `src/features/auth` signs users in and out;
`src/features/home` is the home page, which greets the visitor and asks the API's health check
whether it is up; `src/features/todos` is the todos page, the user's todo list;
`src/features/mailer` sends an email to the user's own address, which locally lands in Mailpit.

## Routing

`src/routing/routeTree.gen.ts` is generated from `src/routes` and committed, so a fresh clone
typechecks before Vite has run — never edit it. `src/routing/router-register.d.ts` is what makes
`<Link to>` reject a path that does not exist.

Routes under `src/routes/_signed-in/` need a session: the pathless `_signed-in` route sends anyone
without one to `/sign-in`, so a new screen behind sign-in only has to go there.

## Translations

User-facing text comes from `<domain>/locales/<locale>.json` through `t()`. Keys are typed, so a
missing one fails `type:check` instead of rendering itself. English is the only locale.

## Calling the API

The app calls the API at `/api` on its own origin, and something in front of it forwards those
requests: Vite's proxy in development, to `API_ORIGIN` or `http://localhost:3000`, and once deployed
the rewrite in `vercel.ts`, which CI points at the API it deployed with the app. Same-origin calls
keep the session cookie first-party, so no setting differs between environments in the app itself.
