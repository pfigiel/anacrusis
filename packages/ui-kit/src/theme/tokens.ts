export const tokens = {
  font: {
    family: { body: 'system-ui, sans-serif' },
    weight: { regular: '400', semibold: '600', bold: '700' },
  },
  text: {
    color: { default: '#1a1d23', dimmed: '#5f6673' },
    font: { size: { xs: '0.75rem', sm: '0.875rem', md: '1rem' } },
    line: { height: '1.5' },
  },
  heading: {
    font: { size: { sm: '1.125rem', md: '1.375rem', lg: '2rem' } },
    line: { height: '1.2' },
    letter: { spacing: '-0.02em' },
  },
  accent: {
    color: { default: '#1f6feb', subtle: 'rgb(31 111 235 / 12%)' },
  },
  danger: {
    color: { default: '#c93c37', subtle: 'rgb(201 60 55 / 12%)' },
  },
  page: { background: { color: '#f6f7f9' } },
  /** Translucent, so an edge or a divider stays as distinct on every surface it lies on. */
  border: { color: 'rgb(0 0 0 / 12%)' },
  /** The page, then each level of nesting a step further from it; see `data-surface` in globals.css. */
  surface: {
    canvas: { background: { color: 'transparent' } },
    1: { background: { color: '#ffffff' } },
    2: { background: { color: 'rgb(0 0 0 / 3%)' } },
    3: { background: { color: 'rgb(0 0 0 / 3%)' } },
  },
  spacing: { xs: '0.25rem', sm: '0.5rem', md: '1rem', lg: '1.5rem', xl: '2rem' },
  radius: { sm: '0.375rem', md: '0.625rem', full: '9999px' },
  shell: { header: { height: '3.5rem' }, navigation: { width: '15rem' } },
  /** A single column of fields, such as sign-in, and the column a screen's content reads in. */
  column: { width: { narrow: '24rem', wide: '40rem' } },
  motion: { duration: '200ms', easing: 'ease' },
} as const

/** Resolved tokens, as the `--an-*` custom properties a stylesheet reads. */
export type CssVariables = Record<string, string>
