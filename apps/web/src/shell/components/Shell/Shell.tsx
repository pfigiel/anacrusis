import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { AppShell } from '@anacrusis/ui-kit'
import classes from './Shell.module.css'

type Props = {
  children: ReactNode
}

export const Shell = ({ children }: Props) => {
  const { t } = useTranslation()

  return (
    <AppShell header={<span className={classes.name}>{t('shell.name')}</span>}>{children}</AppShell>
  )
}
