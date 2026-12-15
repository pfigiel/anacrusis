import { NavLink as MantineNavLink } from '@mantine/core'
import type { ComponentPropsWithRef } from 'react'
import classes from './NavLink.module.css'

// Anchor props let a router wrap it, e.g. TanStack's createLink, which marks the current page with aria-current.
export type Props = Omit<
  ComponentPropsWithRef<'a'>,
  'className' | 'style' | 'children' | 'color' | 'onChange'
> & {
  label: string
}

export const NavLink = ({ label, ...anchor }: Props) => (
  <MantineNavLink component="a" label={label} className={classes.root} {...anchor} />
)
