import { Burger, AppShell as MantineAppShell } from '@mantine/core'
import { useState, type ReactNode } from 'react'
import classes from './AppShell.module.css'

export type Props = {
  header: ReactNode
  navigation?: { label: string; links: ReactNode }
  children: ReactNode
}

export const AppShell = ({ header, navigation, children }: Props) => {
  const [navigationOpened, setNavigationOpened] = useState(false)

  return (
    <MantineAppShell
      header={{ height: 'var(--an-shell-header-height)' }}
      navbar={
        navigation === undefined
          ? undefined
          : {
              width: 'var(--an-shell-navigation-width)',
              breakpoint: 'sm',
              collapsed: { mobile: !navigationOpened },
            }
      }
      className={classes.root}
    >
      <MantineAppShell.Header data-surface className={classes.header}>
        {navigation === undefined ? null : (
          <Burger
            opened={navigationOpened}
            hiddenFrom="sm"
            aria-label={navigation.label}
            onClick={() => setNavigationOpened(!navigationOpened)}
          />
        )}
        {header}
      </MantineAppShell.Header>
      {navigation === undefined ? null : (
        <MantineAppShell.Navbar
          component="nav"
          aria-label={navigation.label}
          data-surface
          className={classes.navigation}
          // A link chosen on a phone closes the drawer it was chosen from.
          onClick={() => setNavigationOpened(false)}
        >
          {navigation.links}
        </MantineAppShell.Navbar>
      )}
      <MantineAppShell.Main>{children}</MantineAppShell.Main>
    </MantineAppShell>
  )
}
