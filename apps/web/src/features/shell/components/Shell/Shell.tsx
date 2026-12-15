import { useQuery } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { AppShell } from '@anacrusis/ui-kit'
import { sessionQuery } from '@/features/auth/api/session-query'
import { SignOutButton } from '@/features/auth/components/SignOutButton'
import classes from './Shell.module.css'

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
    >
      {children}
    </AppShell>
  )
}
