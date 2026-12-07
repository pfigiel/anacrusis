import type { CSSVariablesResolver } from '@mantine/core'
import { flattenTokens } from './flatten-tokens'
import { toCssVariables } from './to-css-variables'
import { tokens } from './tokens'

export const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: toCssVariables(flattenTokens(tokens)),
  // Mantine paints the page from variables no stylesheet of ours may name, and defines them per
  // scheme, so they are overridden there.
  light: {
    '--mantine-color-body': tokens.page.background.color,
    '--mantine-color-text': tokens.text.color.default,
  },
  dark: {},
})
