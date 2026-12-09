import { PasswordInput as MantinePasswordInput } from '@mantine/core'

export type Props = {
  label: string
  autoComplete: 'current-password' | 'new-password'
  value: string
  onChange: (value: string) => void
}

export const PasswordInput = ({ label, autoComplete, value, onChange }: Props) => (
  <MantinePasswordInput
    label={label}
    autoComplete={autoComplete}
    value={value}
    onChange={(event) => onChange(event.currentTarget.value)}
  />
)
