import { TextInput as MantineTextInput } from '@mantine/core'

export type Props = {
  label: string
  type?: 'text' | 'email'
  autoComplete?: string
  value: string
  onChange: (value: string) => void
}

export const TextInput = ({ label, type = 'text', autoComplete, value, onChange }: Props) => (
  <MantineTextInput
    label={label}
    type={type}
    autoComplete={autoComplete}
    value={value}
    onChange={(event) => onChange(event.currentTarget.value)}
  />
)
