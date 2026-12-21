import { useState } from 'react'
import { ColorSwatch, Row, Stack, Text } from '@servd/ui'
import { Plus } from '@icons'
import { isScannableColour } from '../helpers/colour'
import { QR_SWATCHES } from '../helpers/qr-style'

export interface QrColourPickerProps {
  value: string
  onChange: (colour: string) => void
}

/** The QR colour: the preset swatches plus a custom-colour button (a native colour input behind a dashed
 * "+" circle). A custom colour too light to scan on white is rejected with an inline hint, not applied. */
export function QrColourPicker({ value, onChange }: Readonly<QrColourPickerProps>) {
  const [hint, setHint] = useState<string | null>(null)
  const presets: readonly string[] = QR_SWATCHES
  const colours = presets.includes(value) ? [...presets] : [...presets, value]

  return (
    <Stack gap={2}>
      <Row gap={3} align="center">
        <ColorSwatch colors={colours} value={value} onChange={(c) => { setHint(null); onChange(c) }} label="QR colour" />
        <label
          title="Custom colour"
          style={{
            position: 'relative',
            width: 30,
            height: 30,
            borderRadius: 999,
            border: '1.5px dashed var(--color-border-subtle)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--color-text-muted)',
          }}
        >
          <Plus size={14} aria-hidden="true" />
          <input
            type="color"
            aria-label="Custom QR colour"
            value={/^#[0-9a-f]{6}$/i.test(value) ? value : '#1e3a8a'}
            onChange={(e) => {
              const hex = e.target.value.toUpperCase()
              if (isScannableColour(hex)) {
                setHint(null)
                onChange(hex)
              } else {
                setHint('That colour is too light to scan. Pick a darker one.')
              }
            }}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
          />
        </label>
      </Row>
      {hint ? (
        <Text size="body-sm" tone="text-danger" role="alert">
          {hint}
        </Text>
      ) : null}
    </Stack>
  )
}
