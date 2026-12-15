# Coding standards: apps/web

Rules for code in `apps/web`, the web application. They add to the shared rules in the root
[CLAUDE.md](../../CLAUDE.md), which apply here too. Before adding, changing or removing a rule,
follow the `claude-md` skill in
[`.claude/skills/claude-md`](../../.claude/skills/claude-md/SKILL.md).

## Structure

### Features

Put every domain in its own folder under `src/features`, and leave the rest of `src` to what wires
the app together: routing, the locale catalogs, the providers.

- ✅ `src/features/todos/api/todos.ts`
- ❌ `src/todos/api/todos.ts` beside `src/routing`

A reader of `src` then tells the product from its plumbing at a glance, which a domain folder beside
`routes` or `locales` hides.

### Routes

Keep `src/routes` to routing alone: a path, its params handed to a screen, and what must load before
that screen renders.

- ✅ a route module imports its screen from `@/features/projects`
- ❌ a component under `src/routes/projects/`; a domain importing from `src/routes`

Code co-located under the route that shows it is tied to today's URL, and a domain reached from two
routes ends up split across both.

## Localisation

### Message catalogs

Take text a user reads from a message catalog, never from a literal in a component.

- ✅ `t('home.title')`
- ❌ `'Hello, world'`

English is the only locale for now; the catalogs make another language a set of files rather than a
rewrite. Each domain keeps its messages in `<domain>/locales/<locale>.json`, and
`src/locales/catalogs.ts` names the namespace each file lands under and merges them into one catalog
per locale.

### Formatting

Format a date, amount or number a user reads through a formatting helper.

- ✅ `formatAmount(total)`
- ❌ `total.toLocaleString('en-US')`

Formatting is English, and the helper is the one place a locale would enter if that changes.
