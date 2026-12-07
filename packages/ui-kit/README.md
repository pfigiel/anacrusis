# @anacrusis/ui-kit

Every component and every design token the app renders. Mantine supplies structure, accessibility
and behaviour; this package supplies the look and a narrow prop surface, so a screen cannot reach
Mantine directly — [`apps/web`](../../apps/web) lints that import away.

```tsx
import { Heading, UiProvider } from '@anacrusis/ui-kit'
import '@anacrusis/ui-kit/styles.css'
```

Rules for adding a component are in this package's [CLAUDE.md](CLAUDE.md), and for adding a token in
the root [CLAUDE.md](../../CLAUDE.md#design-tokens).

## Theme

`UiProvider` is the only provider an app mounts. The theme is fixed: `src/theme/tokens.ts` holds
every token, and `UiProvider` resolves them into the `--an-*` custom properties stylesheets read.
There is one colour scheme, light, whatever the system prefers.

## Stylesheets

Components style themselves in CSS modules, reading `--an-*`. Loops over sizes or tones use `@each`
and shared rules use the mixins in `src/mixins.css`, both from
[`@anacrusis/postcss-config`](../postcss-config), which a consuming app must load for these
stylesheets to compile.
