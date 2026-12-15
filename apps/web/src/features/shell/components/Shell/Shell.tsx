import { useQuery } from '@tanstack/react-query'
import { createLink } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { AppShell, NavLink } from '@anacrusis/ui-kit'
import { sessionQuery } from '@/features/auth/api/session-query'
import { SignOutButton } from '@/features/auth/components/SignOutButton'
import classes from './Shell.module.css'

const RouterNavLink = createLink(NavLink)

type Props = {
  children: ReactNode
}

export const Shell = ({ children }: Props) => {
  const { t } = useTranslation()
  const { data: session } = useQuery(sessionQuery)

  return (
    <AppShell
      header={
        <div className={classes.header}>
          <span className={classes.name}>{t('shell.name')}</span>
          {session ? (
            <div className={classes.account}>
              <span>{session.user.email}</span>
              <SignOutButton />
            </div>
          ) : null}
        </div>
      }
      navigation={
        session
          ? {
              label: t('shell.navigation.label'),
              links: (
                <>
                  <RouterNavLink
                    to="/"
                    label={t('shell.navigation.home')}
                    activeOptions={{ exact: true }}
                  />
                  <RouterNavLink to="/todos" label={t('shell.navigation.todos')} />
                  <RouterNavLink to="/mailer" label={t('shell.navigation.mailer')} />
                </>
              ),
            }
          : undefined
      }
    >
      {children}
    </AppShell>
  )
}
