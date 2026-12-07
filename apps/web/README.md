# @anacrusis/web

The application: Vite, React, TanStack Router and Query, with components from
[`@anacrusis/ui-kit`](../../packages/ui-kit).

Setup and commands are in the [workspace README](../../README.md); where a new file goes is in
[CLAUDE.md](../../CLAUDE.md#domains).

## Layout

| Path                     | What lives there                                                      |
| ------------------------ | --------------------------------------------------------------------- |
| `src/routes`             | Routing only — a path, its params, what loads before a screen renders |
| `src/locales`            | Merges each domain's catalogs into one per locale                     |
| `src/App.tsx`            | The providers every screen sits inside                                |
| `src/routing/router.tsx` | The router                                                            |

Two domains: `src/shell` frames every screen in ui-kit's `AppShell`, a header over the content, and
`src/home` is the home screen, which greets the visitor and asks the API's health check whether it
is up.

## Routing

`src/routing/routeTree.gen.ts` is generated from `src/routes` and committed, so a fresh clone
typechecks before Vite has run — never edit it. `src/routing/router-register.d.ts` is what makes
`<Link to>` reject a path that does not exist.

## Translations

User-facing text comes from `<domain>/locales/<locale>.json` through `t()`. Keys are typed, so a
missing one fails `type:check` instead of rendering itself. English is the only locale.

## Environment

`.env.development` names the API `pnpm dev` calls, through `VITE_API_URL`. It is committed: nothing
in it is secret.
