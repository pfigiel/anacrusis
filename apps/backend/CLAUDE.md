# Coding standards: apps/backend

Rules for code in `apps/backend`, the API. They add to the shared rules in the root
[CLAUDE.md](../../CLAUDE.md), which apply here too. Before adding, changing or removing a rule,
follow the `claude-md` skill in
[`.claude/skills/claude-md`](../../.claude/skills/claude-md/SKILL.md).

## Structure

### Sub-apps

Give each domain a Hono sub-app in its own top-level folder under `src`, exported from its barrel,
and let `app.ts` only mount them.

- ✅ `app.route('/projects', projects)` in `app.ts`
- ❌ `app.get('/projects/:id', …)` in `app.ts`

Everything a domain serves then lives in one folder, as on the frontend, and `app.ts` reads as a map
of the API.
