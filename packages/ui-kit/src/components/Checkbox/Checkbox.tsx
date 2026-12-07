import { Checkbox as MantineCheckbox } from '@mantine/core'

export type Props = {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export const Checkbox = ({ label, checked, onChange }: Props) => (
  <MantineCheckbox
    label={label}
    checked={checked}
    onChange={(event) => onChange(event.currentTarget.checked)}
  />
)
