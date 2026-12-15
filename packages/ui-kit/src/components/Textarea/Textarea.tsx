import { Textarea as MantineTextarea } from '@mantine/core'

export type Props = {
  label: string
  value: string
  onChange: (value: string) => void
}

export const Textarea = ({ label, value, onChange }: Props) => (
  <MantineTextarea
    label={label}
    autosize
    minRows={4}
    value={value}
    onChange={(event) => onChange(event.currentTarget.value)}
  />
)
