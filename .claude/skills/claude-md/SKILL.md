---
name: claude-md
description:
  How to add, change, move or remove a rule in this repo's CLAUDE.md files — the root one for shared
  rules and one per app or package for its own — and how to keep them balanced as they grow. Use
  whenever an edit touches any CLAUDE.md in this repo — "add a rule", "document this convention",
  "write this down for agents", "remember to always…", "update the coding standards" — and when
  asked to review, clean up or split one, even if the request does not name the file.
---

# Maintaining CLAUDE.md

The rules are split across files:

- **The root `CLAUDE.md`** holds the rules shared across the workspace. It is loaded in full into
  every agent session, so every line costs context in every task.
- **A folder's own `CLAUDE.md`** — `apps/web`, `apps/backend`, `packages/ui-kit` — holds the rules
  for that app or package alone. Claude Code loads it on top of the root one while working in that
  folder, and never sees it otherwise.

The root preamble lists every nested file. The aim is files where each rule is easy to find, says
what to do in its first sentence, and weighs about as much as its neighbours.

Work through the steps in order, then run the checklist at the end before reporting the change.

## 1. Decide whether it belongs here

A rule goes into `CLAUDE.md` only when all of these hold:

- **A tool cannot enforce it.** If ESLint, Stylelint, Prettier, TypeScript or knip can check it, add
  it to that tool's config instead. A rule that lint enforces may keep a line in the file only when
  knowing it up front saves a failed lint run, and then only as part of a wider rule.
- **It applies beyond one change.** A decision about a single feature belongs in that feature's code
  or pull request.
- **It is not already here.** Search every `CLAUDE.md` for the concept under every name it might go
  by. If a rule covers it, extend that rule rather than adding a neighbour.
- **It is not a one-time setup step.** Those go into a script under `scripts/setup` and the README's
  "Setting up a new project" list.

## 2. Place it

### Pick the file

Ask where the code the rule governs can live.

- **More than one app or package** — naming, structure, React, styling, workflow: the root file.
- **One app or package only** — routes in `apps/web`, Hono sub-apps in `apps/backend`, Mantine
  wrappers in `packages/ui-kit`: that folder's `CLAUDE.md`.
- **One folder with no `CLAUDE.md` yet:** create one in the same shape as the existing nested files
  — a `# Coding standards: <path>` title and the preamble they share — and add it to the list in the
  root preamble.

A rule in a nested file reaches only agents working in that folder. When a rule is needed by someone
working elsewhere — a styling rule the web app's own CSS modules follow as much as ui-kit's — it
belongs in the root, even if it started in one folder. When a rule stops applying to more than one
folder, move it down; when it starts to, move it up. A nested file left with no rules is deleted
with its line in the root preamble.

### Pick the place in the file

Every file has one `#` title, a short preamble, `##` sections and `###` rules. Nothing else: no
`####`, no prose directly under a `##`, no rule outside a section.

- **Pick the section by what the rule governs**, not by where the request came from. A naming rule
  for React components goes under Naming, not React.
- **Open a new section** only when the rule fits none and at least two rules will live there. One
  orphan rule goes into the nearest section.
- **Give each rule a unique name** across the whole file: headings become anchors, and two rules
  called "Domains" collide. Keep names unique across files too, so a name says which rule it is.
- **Link across files by relative path and anchor**, from the file that links:
  `[Localisation](apps/web/CLAUDE.md#localisation)` from the root, `[YAGNI](../../CLAUDE.md#yagni)`
  from a nested file.

## 3. Write it in the shape

Every rule has the same four parts, in this order:

```markdown
### Barrels

Give a folder that encapsulates something an `index.ts` re-exporting its public names one by one,
and import the folder rather than the file inside it.

- ✅ `import { Alert } from '../Alert'`; `export { Alert } from './Alert'`
- ❌ `import { Alert } from '../Alert/Alert'`; `export * from './Alert'`

The import path names the folder and stops. Naming each export draws the line between what the
folder offers and what its files share only with each other.

Exception: a package's public surface is the only other barrel.
```

1. **The rule:** the first paragraph, opening with an imperative that says what to do. An agent
   skimming the file reads only this sentence, so it must work alone.
2. **Examples**, when the rule is a shape rule (below).
3. **The reason**, in one or two sentences. A reason lets an agent apply the rule to cases it never
   names; a paragraph of reasoning is usually a second rule, or code that should change.
4. **The exception**, only if one exists: one paragraph starting `Exception:`, always last.

### Shape rules and policy rules

Ask: can a reviewer tell whether the rule was followed by looking only at the changed lines?

- **Yes, it is a shape rule:** following it shows in a name, a path, an import, a construct or a CSS
  declaration. It gets a ✅ and a ❌ example.
- **No, it is a policy rule:** judging it needs something outside the changed lines, such as other
  call sites, the requirement, or what was run. It gets no examples.
- **Mixed:** only the part that shows in the lines gets the pair.

### Examples

Agents copy examples more closely than they follow prose, so an example teaches every detail in it.

- Put the ✅ first and the ❌ directly after it. Never show a ❌ without a ✅ in the same rule.
- Keep each to one line where the construct fits on one, as an inline-code list item.
- Use a code block only when the construct spans lines, and mark it with a `✅` or `❌` comment on
  its first line.
- Use realistic names from the product (`Alert`, `rowOf`, `projects/rooms`), never `foo` or `bar`.
- Show one or two of each, not every variant.

### Wording

- **Calm imperatives.** No MUST, NEVER or IMPORTANT in capitals: current models follow instructions
  closely, and shouting makes them over-apply a rule to cases it was not meant for.
- **One term per concept**, the one the file already uses. A synonym reads as a different concept.
- **Say the rule once,** in one file. Link to the rule that owns a concept (`[YAGNI](#yagni)`)
  instead of restating it, and never copy a root rule into a nested file.
- **Match the prose of the rest of the file:** English, wrapped by Prettier at 100 columns.

## 4. Keep the file balanced

These are budgets, not targets, and each applies to every `CLAUDE.md` on its own. When a change
pushes past one, rebalance in the same change rather than leaving it for later.

| Measure                         | Budget                   | When exceeded                                                               |
| ------------------------------- | ------------------------ | --------------------------------------------------------------------------- |
| Prose lines in one rule         | about 15                 | Split it into two rules, or cut the reasoning back to one or two sentences. |
| Example lines in one rule       | about 4                  | Keep the most telling pair, drop the rest.                                  |
| Code lines in one rule          | about 20                 | Shrink the example to the smallest construct that shows the rule.           |
| Rules in one section            | about 8                  | Split the section along a seam it already has.                              |
| One section's share of the file | about a third            | Split the section, or move its folder-specific rules to that folder's file. |
| The root file                   | about 24 KB (~6k tokens) | Move rules that apply to one folder into that folder's file.                |
| A nested file                   | about 12 KB (~3k tokens) | It is loaded on top of the root, so trim it before it grows past half.      |

When a change adds a rule, also look for one to take away: a rule a tool now enforces, a rule about
code that no longer exists, or two rules that say the same thing.

## Checklist

Before reporting the change, confirm each of these and fix what fails:

- [ ] Each rule sits in the right file: the root for rules shared across folders, a folder's own
      file for rules about that folder alone.
- [ ] The root preamble's list matches the nested files that exist.
- [ ] Only `#`, `##` and `###` headings; every `###` sits under a `##`; no prose directly under a
      `##`.
- [ ] Every `###` name is unique across all `CLAUDE.md` files, and every cross-file link resolves.
- [ ] Each changed rule opens with an imperative that works alone.
- [ ] Each changed shape rule has a ✅ followed by a ❌; no policy rule has examples.
- [ ] At most one `Exception:` paragraph per rule, and it is last.
- [ ] No rule, section or file is past its budget in the table above.
- [ ] Prettier passes on the file.
- [ ] The report to the user names each rule added, changed, moved or removed, in which file, and
      any budget the change brought close to its limit.
