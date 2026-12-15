---
name: simplify-review
description:
  Review a change in this repo for what could be simpler — code the workspace already has, code that
  could be adapted to serve both places, code that should not exist — and present numbered findings
  for the developer to choose from before anything is edited. Use for "simplify this", "review
  this", "can this be simpler", "is there something we can reuse", "is this over-engineered",
  /simplify-review, and in place of the built-in simplify skill in this repo.
---

# Simplify review

Review a change the way the developer who maintains this workspace for years would: by asking
whether the codebase as a whole gets simpler or more complicated with it, not only whether the diff
reads well. Present what you find and let the developer decide; edit nothing until they have.

Simplicity here means less for a reader to hold in their head. Fewer lines usually serve that, but
never at the cost of readability: a short form that needs decoding, a merged function whose branches
are unrelated, or a name made vaguer so two call sites can share it is a step backwards.

## 1. Pick the change

Review what the developer names: uncommitted changes, the last commit, a branch, a pull request or a
set of files. With nothing named, take the uncommitted changes, or the last commit if there are
none. Read the whole diff, then the code it touches — callers, callees, the `CLAUDE.md` files of the
folders it lives in.

## 2. Look at the wider picture

Before judging a single line, find what the workspace already has near it. A diff that reads well on
its own can still be a second copy of something three folders away.

- **Search by concept, not by name.** A new `formatDue` may duplicate an existing `dueInDaysOf`;
  search for what the code does — the API it calls, the token it reads, the shape it builds — as
  well as the words in its name.
- **Look where reusable code lives:** `packages/ui-kit` for components, tokens and mixins; the same
  domain's `hooks`, `utils`, `api` and `constants` in the app; sibling domains doing the same thing
  (`auth`, `todos`, `home`, `shell` in `apps/web/src/features`; the same modules in `apps/backend`);
  `apps/e2e/support` for spec helpers; `packages/*` configs for anything a tool could enforce.
- **Look at the platform and installed dependencies** — the standard library, the browser, React,
  Mantine through ui-kit, TanStack Router and Query, Hono, Drizzle — before accepting hand-written
  code for what they already do.

For a large diff, hand this search to an `Explore` agent per area and keep only its conclusions.

## 3. Look for

1. **Reuse:** the workspace already does this. Name the path and show the call that replaces the new
   code.
2. **Adapt to reuse:** something close exists but differs by a case it does not handle. Say what the
   smallest change to it is — a prop, a parameter, a slot, a token — so both places use it, and
   check that the change keeps every existing call site working and its name still true. Prefer this
   over a near-copy only when the two really are the same concept; code that merely looks alike and
   will change for different reasons stays apart.
3. **Delete:** code nothing needs — a prop no call site passes, a branch that cannot run, an export
   with no importer, configuration for what does not exist. See [YAGNI](../../../CLAUDE.md#yagni).
4. **Simplify:** the same behaviour in less code a reader still follows at a glance — a layer that
   only forwards, a type conversion the platform makes unnecessary, state derivable from other
   state, an effect that should be a computed value.
5. **Altitude:** the fix sits at the wrong level — a workaround at one call site while the shared
   component stays broken, logic in a screen that belongs to its domain's `hooks` or `utils`, a
   style override that belongs in the ui-kit wrapper.
6. **Repo rules:** a rule from a `CLAUDE.md` the change breaks and lint cannot catch — a styling
   prop instead of a slot, a barrel skipped, a file named after nothing it exports.
7. **Efficiency:** work clearly repeated or wasted — a query per item, a refetch the cache already
   holds, a re-render on every keystroke. Only where the cost is real at this app's load.

Do not move code into a new package for a single consumer, and do not propose an abstraction over
one implementation: [Shared code](../../../CLAUDE.md#shared-code) and YAGNI decide when that
happens, and a simplification that adds a layer is not one.

## 4. Check before you report

- Every finding names the files and lines involved and shows, in a sentence or a short snippet, what
  the code would become. No concrete replacement, no finding.
- Confirm it: open the code you propose to reuse and check it does what the finding claims, grep the
  callers of anything you propose to change or delete.
- Weigh readability: read the proposed form as someone new to the file would. If it is shorter but
  slower to understand, drop the finding.
- No taste, no "consider", nothing lint, Prettier or knip already reports.

## 5. Present

Start with `What this change does:` in two sentences.

Number the findings in one list, most valuable first, so the developer can answer "do 1 and 3". Each
finding has:

```markdown
1. **Reuse `Notice` for the sign-in error** — reuse
   - **Where:** `apps/web/src/features/auth/components/SignInScreen/SignInScreen.tsx:40-58`
   - **Now:** the form builds its own error box with an icon and a dimmed message.
   - **Instead:** `<Notice tone="danger">{message}</Notice>` from `@anacrusis/ui-kit`; the module's
     `.error` rules go with it.
   - **Trade-off:** none; the box looks like every other notice. (Or say what gets harder.)
   - **Size:** −18 lines.
```

End with `Total: −<N> lines possible.` and one `Not checked:` line if something mattered that you
could not check. With nothing found, say so and what you looked at.

Then stop and wait for the developer's choice.

## 6. Apply what was chosen

Apply only the findings the developer picked, each as proposed; if one turns out bigger than
described once you are in the code, stop and say so instead of widening it. Then verify as
[Verification](../../../CLAUDE.md#verification) says — types, lint, the build and `pnpm e2e` where
behaviour could have moved — and report which ran.
