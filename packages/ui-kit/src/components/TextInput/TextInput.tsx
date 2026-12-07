import { TextInput as MantineTextInput } from '@mantine/core'

export type Props = {
  label: string
  value: string
  onChange: (value: string) => void
}

export const TextInput = ({ label, value, onChange }: Props) => (
  <MantineTextInput
    label={label}
    value={value}
    onChange={(event) => onChange(event.currentTarget.value)}
  />
)
