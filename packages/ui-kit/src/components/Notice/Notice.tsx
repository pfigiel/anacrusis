import { Alert } from '@mantine/core'
import clsx from 'clsx'
import type { ReactNode } from 'react'
import classes from './Notice.module.css'

type Tone = 'accent' | 'danger'

export type Props = {
  tone?: Tone
  children: ReactNode
}

// A danger notice interrupts a screen reader; an accent one waits for it to finish.
export const Notice = ({ tone = 'accent', children }: Props) => (
  <Alert
    role={tone === 'danger' ? 'alert' : 'status'}
    classNames={{ root: clsx(classes.root, classes[tone]), message: classes.message }}
  >
    {children}
  </Alert>
)
