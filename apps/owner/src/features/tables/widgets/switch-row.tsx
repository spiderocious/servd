import type { ReactNode } from 'react'
import { FieldLabel, Row, Stack, Switch, Text } from '@servd/ui'

export interface SwitchRowProps {
  /** The setting's name. */
  label: string
  /** (?) help text on the label. */
  help?: string
  /** Muted explanation under the label. */
  description?: ReactNode
  checked: boolean
  onChange: (next: boolean) => void
  disabled?: boolean
}

/** A setting with a switch on the right: label (+ optional help glyph and muted description) on the left. */
export function SwitchRow({ label, help, description, checked, onChange, disabled = false }: Readonly<SwitchRowProps>) {
  return (
    <Row gap={4} align="center">
      <Stack gap={1} style={{ flex: 1, minWidth: 0 }}>
        <FieldLabel {...(help ? { help } : {})}>{label}</FieldLabel>
        {description ? (
          <Text size="body-sm" tone="text-muted">
            {description}
          </Text>
        ) : null}
      </Stack>
      <Switch checked={checked} onCheckedChange={onChange} aria-label={label} disabled={disabled} />
    </Row>
  )
}
