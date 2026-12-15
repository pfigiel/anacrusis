# Coding standards

Rules for anyone writing code in this repository, human or agent. Claude Code loads this file
automatically. The repository is one pnpm workspace run through turbo: `apps/*` are the
applications, `packages/*` are the libraries and shared configuration they build on. How the
workspace is run — commands, git hooks — is in [README.md](README.md), and so is
[setting up a new project](README.md#setting-up-a-new-project): a step an agent takes there by hand,
such as a repository setting, goes into a setup script before the work is done.

A rule goes here only when a linter cannot enforce it. Anything mechanically checkable belongs in
`@anacrusis/eslint-config`, `.prettierrc.json`, `.stylelintrc.json` or `packages/tsconfig`.

Every rule has the same shape: what to do, then examples, then why, then any exception. A rule gets
a ✅ and a ❌ example when following it is visible in the changed lines alone — a name, a path, an
import, a construct. A rule that depends on anything else — other call sites, the requirement, what
was run — gets none. Before adding, changing or removing a rule, follow the `claude-md` skill in
[`.claude/skills/claude-md`](.claude/skills/claude-md/SKILL.md).

This file holds the rules shared across the workspace. A rule for one app or package lives in that
folder's own `CLAUDE.md`, which Claude Code loads on top of this one while working there:
[`apps/web`](apps/web/CLAUDE.md), [`apps/backend`](apps/backend/CLAUDE.md) and
[`packages/ui-kit`](packages/ui-kit/CLAUDE.md).

## General

### Comments

Write a comment only when the code cannot say it: code that is hard to follow and cannot be
simplified, a workaround, or a _why_ the code cannot show — an external constraint, a spec, a
deliberate choice against the obvious alternative.

- ✅ `// Safari fires blur before click, so the menu would close before the item is chosen`
- ❌ `// Increment the counter`

Fitting one of those makes a comment eligible, not justified: name the reader who gets something
wrong without it and what they would wrongly conclude, and if you cannot, delete it. Otherwise
rename, extract or split. A comment restating the code doubles what a reader checks and goes stale
the first time the code changes without it. JSDoc on an export meets the same bar, earning its place
by saying what the name and signature do not.

Keep it to one line. A comment that needs a paragraph is usually explaining a rule, which belongs in
this file, or covering for code that should change instead.

### Suppressions

Fix what a tool reports instead of silencing it. Where a suppression is genuinely warranted, use
`@ts-expect-error` for a type error and give every suppression a one-line reason.

- ✅ `// @ts-expect-error -- the generated types omit nullable joins`
- ❌ `// @ts-ignore`, a bare `// eslint-disable-next-line`

`@ts-expect-error` fails once the underlying error is gone, so the suppression cannot outlive its
cause. Lint requires the reason and rejects a directive that suppresses nothing, but cannot tell
whether the suppression earns its place.

Exception: generated files. Their suppressions belong to the generator and are rewritten on the next
build, so exclude the file from the tool rather than editing what it wrote.

### YAGNI

Build what a current requirement asks for, and nothing beyond it.

- No prop, parameter or option without a call site passing it.
- No abstraction over a single implementation; the second case shows where the seam belongs.
- No configuration for what does not exist: an ignore entry for a directory nothing writes, a lint
  rule for a framework not installed.
- No placeholders: empty modules, flags guarding unbuilt features, exports with no importer.

A guess about what comes next is usually wrong, and the code written for it is maintained, reviewed
and read until someone deletes it. "We might need it later" is no reason to write or keep code,
because git still has it.

Delete code nothing references, with its styles, in the change that stranded it. Code only its own
package references stays but leaves the barrel: a public export is a promise to keep something
working.

Exception: something a later change could not retrofit cheaply, such as a stored data shape. Say
which.

### Language

Write code, comments, commit messages and documentation in English.

The product itself is English too; how its text and values reach the user is under
[Localisation](apps/web/CLAUDE.md#localisation) in the web app's rules.

## Naming

### File names

Name a module with one export after that export, in the export's case: PascalCase for a component,
kebab-case for everything else.

- ✅ `flatten-tokens.ts` exports `flattenTokens`; `Text.tsx` exports `Text`
- ❌ `utils.ts` exports `flattenTokens`; `text.tsx` exports `Text`

A reader searching for a name then finds the file without opening any.

Exception: a module exporting several related things is named for what they have in common, as
`tokens.ts` is, rather than after its largest export.

### Mapper names

Name a function that turns its arguments into something after what it returns, followed by `Of`.

- ✅ `rowOf(element)`, `dueInDaysOf(days)`, `sortOf(columns, sorting)`
- ❌ `ofRow(element)`, `toRow(element)`, `mapElementToRow(element)`

The call reads as a phrase — "the row of this element" — and the name says what comes back before
the arguments say where from.

### Props types

Call a component's props type `Props`, rename it at the import when using it elsewhere, and list
callbacks last.

- ✅ `type Props` in `Alert.tsx`; `import { type Props as AlertProps } from '../Alert'`
- ❌ `type AlertProps` in `Alert.tsx`

`Props` means the component in the same file; away from that component the name no longer says which
one, so the import says it instead.

Exception: lint allows the prefix where it is the only thing telling two types apart — several props
types in one file, or one declared away from its component.

## Structure

### Domains

Organise every app by domain, not by page or by layer, dividing the tree by domain first and by kind
of code last.

- ✅ `projects/hooks/use-room.ts`, `projects/constants/rooms.ts`
- ❌ `projects/rooms/` beside `projects/components/`; `components/projects/`

Everything a feature is made of — screens, components, data access, rules — then lives in one
folder. A domain splits into sub-domains where it needs to; below the last of them come the
technical folders: `api`, `components`, `hooks`, `contexts`, `constants`, `utils`, `locales`. A
technical folder never holds a domain folder, and the two never sit side by side, or one path
segment names part of the product and its neighbour a kind of code.

A concept smaller than a sub-domain spreads across the technical folders by name. Once it outgrows
that it becomes a sub-domain, and so does everything at its level: the parent's technical folders
move down into sub-domains of their own.

### UI library

Import `@mantine/*` only inside `packages/ui-kit`; an app imports the wrappers from its public
surface.

- ✅ `import { Button } from '@anacrusis/ui-kit'`
- ❌ `import { Button } from '@mantine/core'` in an app

`@anacrusis/ui-kit` is the component library: Mantine wrappers in `components`, the tokens and the
Mantine theme in `theme`, and the global stylesheets. It knows nothing about the product — no
catalog, no API — so a screen can change what it shows without reaching past a component's prop
surface. Lint rejects a Mantine import in an app.

### Shared code

Move logic into its own package under `packages/` once a second package needs it, and keep it in the
one package using it until then.

Each piece in a package gets its own folder and a barrel. Moving earlier guesses at a second
consumer, which is what [YAGNI](#yagni) rules out.

Exception: `@anacrusis/ui-kit` is a package from the start, with one consumer, so that the line
between the component library and the product is one no import can cross.

### Barrels

Give a folder that encapsulates something an `index.ts` re-exporting its public names one by one,
and import the folder rather than the file inside it.

- ✅ `import { Alert } from '../Alert'`; `export { Alert } from './Alert'`
- ❌ `import { Alert } from '../Alert/Alert'`; `export * from './Alert'`

The import path names the folder and stops; lint rejects the repeated segment. Naming each export
draws the line between what the folder offers and what its files share only with each other, which
`export *` hands to everyone.

A package's public surface is the only other barrel. One indexing everything below it hides where
things live and drags unrelated modules along behind one import.

## Testing

### End-to-end tests

Cover every new or changed piece of functionality with a Playwright spec in [`apps/e2e`](apps/e2e),
in the same change. Write no unit tests and add no other test runner.

A new feature adds a spec; a change to how one behaves updates the spec covering it, so the suite
describes the app as it is rather than as it was. A bug fix adds the test that would have caught it.
`pnpm e2e` runs on every commit, so a change that breaks a spec does not land.

Exception: a change with no effect on what someone can do in the app — a refactor, a restyle,
tooling — needs no new spec. The existing suite passing is what shows that.

### Verification

Verify a change through types, lint, the build and `pnpm e2e`, and report which of those ran.

Looking at the running app is the human's job. An agent opens no browser to see whether a change
renders unless it was asked to; it reports what it could verify — including the compiled CSS — then
says what to look at and what might be wrong with it.

## React

### Modal state

Take a modal's open state from `useDisclosure`, and always render the modal, passing `opened`.

- ✅ `const [draftOpened, draft] = useDisclosure(false)`;
  `<DraftModal opened={draftOpened} onClose={draft.close} />`
- ❌ `const [draftOpened, setDraftOpened] = useState(false)`; `{draftOpened && <DraftModal />}`

`draft.open` and `draft.close` are stable and say what they do at the call site, which
`setDraftOpened(false)` passed as a handler does not. A modal mounted only while open throws its
state away mid-interaction and skips the closing transition.

### Callbacks in JSX

Inline a callback in JSX only while it is one expression; name anything longer in the component body
above the `return`.

- ✅ `onChange={(value) => setSearch(value)}`
- ❌ `onSelect={(step) => { const stage = stages[step]; if (stage) onReturnTo(stage) }}`

```tsx
// ✅
const returnToStep = (step: number) => {
  const stage = stages[step]

  if (stage !== undefined) {
    onReturnTo(stage)
  }
}

return <Stepper steps={labels} active={reached} onSelect={returnToStep} />
```

The name says what the handler does, which an inline body only implies, and the JSX goes back to
naming elements and their props.

### Variants

Give a component no styling prop. A call site that must change how it looks passes a class to a slot
the component exposes.

- ✅ `<Card className={classes.flush}>`; `<Card><Card.Body>…</Card.Body></Card>`
- ❌ `<Card padding="none">`, `<Card compact>`

A styling prop spells a stylesheet into a React API, and the next call site wants the variant it
lacks. Expose `className` for the root and named slots where something needs one. Where the
difference is structural, compose instead: `Card` pads nothing, and content that needs padding sits
in `Card.Body`.

Exception: a prop carrying meaning. `Badge`'s tone outlives a redesign; `padding="none"` does not.

## Styling

### Design tokens

Read every colour and size from an `--an-*` token in the CSS module.

- ✅ `color: var(--an-text-color-dimmed)`
- ❌ `color: #868e96`; `color: var(--mantine-color-dimmed)`

`--mantine-*` variables are Mantine's names for values we own, and stylelint rejects them. A token
is written as a tree in ui-kit's `src/theme/tokens.ts`, and its name is the path to it joined by
dashes: `text.color.dimmed` becomes `--an-text-color-dimmed`. Nest as deep as the name needs and no
deeper, and add a token when a component reaches for it.

### Surfaces

Mark a container with `data-surface` instead of giving it a background.

- ✅ `<section data-surface>`
- ❌ `.panel { background-color: … }`

`globals.css` places a surface one step of the ladder above the one it is nested in: canvas, then
levels 1 to 3, deeper nesting staying on 3. A band inside a container — a card's title, a table's
header — is a surface of its own. Fades and pinned columns read `--an-surface-background-color`, so
they match whatever they sit on. Borders and dividers read `--an-border-color`, which is translucent
and shifts whatever lies beneath it by the same step, so one colour serves every level.

Exception: a popover portalled out of the page cannot be placed by nesting, and names its level with
the `surface` mixin.

### Cascade layers

Override Mantine by writing the rule in a CSS module, with no `!important` and no doubled selector.

- ✅ `.root { border-radius: var(--an-radius-md); }` in `Button.module.css`
- ❌ `border-radius: 4px !important`; `.root.root { … }`

Every `*.module.css` in ui-kit is wrapped in `@layer ui-kit`, with Mantine in `@layer mantine` below
it and app stylesheets unlayered above both, so the override holds without bundler order to get
right. [`packages/postcss-config/README.md`](packages/postcss-config/README.md) records what stays
out of the layers.

### Repeated rules

Write CSS rules that differ only by the variant in their name and their token as an `@each` loop.

```css
/* ✅ */
@each $size in sm, md, lg {
  .$(size) {
    width: var(--an-table-column-width-$(size));
  }
}

/* ❌ */
.sm {
  width: var(--an-table-column-width-sm);
}
.md {
  width: var(--an-table-column-width-md);
}
.lg {
  width: var(--an-table-column-width-lg);
}
```

The loop states the rule once: a reader checks one line instead of diffing three, a new variant is
one name in the list, and a rule drifting from its siblings cannot hide.

Exception: spell the rules out where they stop being the same rule — a variant reaching for a second
property, or a different one.

### Motion

Animate every change of state over `--an-motion-duration` through the `transition` mixin, naming the
properties that change.

- ✅ `@mixin transition; transition-property: background-color, color;`
- ❌ `transition-property: all`; `transition: background-color 150ms`

Hover, focus, the active route, a sidebar collapsing — each moves rather than snaps, short enough to
stay ahead of the pointer and long enough to read as motion. `globals.css` zeroes the token under
`prefers-reduced-motion`. `all` animates whatever the browser adds later, and layout properties
nobody meant to move.

### Tables

Start every value in a table at the left edge of its column — amounts, counts and dates included.
Only a column of actions aligns to the end.

- ✅ an amount column with the default alignment
- ❌ `text-align: right` on an amount column

Left-aligned numbers are a deliberate choice for this repo, not an oversight to correct with decimal
alignment. Actions align to the end so their buttons sit against the row's far edge.

## Dependencies

### Package audits

Clear a high or critical advisory from `pnpm deps:audit` by removing the vulnerability, not the
report. Take the first remedy that applies:

1. Upgrade to the release carrying the fix, pinning a transitive package through `overrides` in
   [`pnpm-workspace.yaml`](pnpm-workspace.yaml) where the one above it lags.
2. Patch with `pnpm patch` where the fix exists upstream but no release reaches our tree.
3. Waive only when neither works: read the advisory, decide whether what it describes can happen
   here, and add that one GHSA to `auditConfig.ignoreGhsas`.

- ✅ one GHSA in `ignoreGhsas`, with a comment saying no fix is published and what makes the risk
  acceptable here
- ❌ a raised `--audit-level`; a package ignored wholesale

Both of those hide the next advisory as well. Delete a waiver in the change that upgrades past it.

## Workflow

### Branches

Make every change on a branch and land it through a pull request set to auto-merge, with
`gh pr merge --auto --merge` right after `gh pr create`. Leave auto-merge off only when asked to.

`main` accepts only commits that passed CI, so the pull request is where the checks run before a
change reaches production, and auto-merge lands it the moment they pass, with no reviewer to wait
for. A failing check holds the merge: fix it on the branch, and auto-merge picks the fix up.
[Pull requests](#pull-requests) says how the pull request is written.

### Commits

Write the subject as `type(scope): what changes`, in lower case and the imperative, without a full
stop, saying what changes for the user or the business. For a refactor or other technical work, say
what changed technically through its effect.

- ✅ `fix(web): outline invalid fields and scroll the first into view`
- ✅ `test(e2e): shrink the seeded DOM to halve the suite's run time`
- ❌ `Fixed validation.`; `fix(web): update FormField.tsx`; `refactor(web): change test fixtures`

A subject that names what changes for someone tells a reader of the history why to open the commit;
one naming files or actions says only what the diff already shows.

The type is `feat`, `fix`, `refactor`, `test`, `docs`, `ci` or `chore`. The scope is the workspace
package the change lives in, left out when the change spans several. A body is optional: add one
only for what the subject cannot carry, such as what was wrong before, and keep it as brief as the
subject — a few lines of prose wrapped at 72 characters.

Add no agent attribution: no `Co-Authored-By` trailer, no "Generated with" line. A commit is its
author's, whoever drafted it.

### Pull requests

Title a pull request as a commit subject, and write its description from
[PULL_REQUEST_TEMPLATE.md](PULL_REQUEST_TEMPLATE.md): the same headings in the same order, each
filled as the template asks, and nothing added around them.

- ✅ `feat(web): sign in with Google`
- ❌ `Google sign-in`; `feat/google-sign-in`; `WIP`

A pull request lands as a merge commit, neither squashed nor rebased, and GitHub takes the merge
commit's subject from the title: `feat(web): sign in with Google (#5)`. The title then follows
[Commits](#commits), so the merge reads like every other commit and the commits beneath it stay in
the history.

The author writes every section from what the work actually did, leaving no placeholder for someone
else. The description stays under 300 words, not counting the title.
