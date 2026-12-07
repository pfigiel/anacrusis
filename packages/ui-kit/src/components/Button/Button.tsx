import { Button as MantineButton } from '@mantine/core'
import type { ReactNode } from 'react'

export type Props = {
  type?: 'button' | 'submit'
  children: ReactNode
  onClick?: () => void
}

export const Button = ({ type = 'button', children, onClick }: Props) => (
  <MantineButton type={type} onClick={onClick}>
    {children}
  </MantineButton>
)
