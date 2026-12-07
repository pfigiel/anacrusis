# Coding standards: packages/ui-kit

Rules for code in `packages/ui-kit`, the component library. They add to the shared rules in the root
[CLAUDE.md](../../CLAUDE.md), which apply here too. Before adding, changing or removing a rule,
follow the `claude-md` skill in
[`.claude/skills/claude-md`](../../.claude/skills/claude-md/SKILL.md).

## Components

### Mantine wrappers

Wrap Mantine's component before building one out of primitive elements.

- ✅ a `Tabs` component wrapping Mantine's `Tabs`
- ❌ a hand-rolled `<div role="tablist">`

Mantine supplies structure, accessibility and behaviour; the wrapper supplies the look and the prop
surface.

Exception: hand-roll only when wrapping would mean fighting the component — overriding most of what
it declares, or bending a model it cannot express.

### Style props

Style a component through its CSS module, never through a Mantine style prop.

- ✅ `.root { padding: var(--an-spacing-md); }`
- ❌ `<Card padding="md">`, `c="dimmed"`, `mt="lg"`

Style props read Mantine's scales, so the same name means one value in a prop and another in the
stylesheet. Where Mantine takes a value it owns from a CSS variable, set that variable in the
module: `--app-shell-padding: var(--an-spacing-md)` on the shell's root is the `padding` prop,
spelled in our tokens.

Exception: a prop still carries structure — what a component is made of, and the measurements
Mantine needs to place the rest, such as the header height an `AppShell` offsets its main region by.
It passes an `--an-*` token rather than a number.
