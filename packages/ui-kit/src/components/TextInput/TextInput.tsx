import { TextInput as MantineTextInput } from '@mantine/core'

export type Props = {
  label: string
  className?: string
  type?: 'text' | 'email'
  autoComplete?: string
  readOnly?: boolean
  value: string
  onChange?: (value: string) => void
}

export const TextInput = ({
  label,
  className,
  type = 'text',
  autoComplete,
  readOnly,
  value,
  onChange,
}: Props) => (
  <MantineTextInput
    label={label}
    className={className}
    type={type}
    autoComplete={autoComplete}
    readOnly={readOnly}
    value={value}
    onChange={(event) => onChange?.(event.currentTarget.value)}
  />
)
