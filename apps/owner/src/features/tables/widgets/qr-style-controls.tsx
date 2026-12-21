import { FieldLabel, OptionTiles, Row, Spacer, Stack, Text } from '@servd/ui'
import { FRAME_OPTIONS, FRAME_PRINT } from '../helpers/qr-style'
import type { QrFrameOption, QrStyle } from '../types/tables'
import { QrColourPicker } from './qr-colour-picker'
import { SwitchRow } from './switch-row'

export interface QrStyleControlsProps {
  style: QrStyle
  onChange: (patch: Partial<QrStyle>) => void
}

/** The QR styling controls under the stage: colour, centre logo, frame, and the print note for the frame. */
export function QrStyleControls({ style, onChange }: Readonly<QrStyleControlsProps>) {
  const print = FRAME_PRINT[style.frame]
  return (
    <Stack gap={5}>
      <Stack gap={3}>
        <Row align="center">
          <FieldLabel help="The colour of the code and its centre logo. It must stay dark enough to scan.">Colour</FieldLabel>
          <Spacer grow />
          <Text size="body-sm" tone="text-muted">
            {style.colour}
          </Text>
        </Row>
        <QrColourPicker value={style.colour} onChange={(colour) => onChange({ colour })} />
      </Stack>

      <SwitchRow
        label="Logo in the centre"
        help="Places the Servd mark in the middle of the code. The code stays scannable."
        checked={style.logo}
        onChange={(logo) => onChange({ logo })}
      />

      <Stack gap={3}>
        <FieldLabel help="The printed shape around the code. Preview it above.">Frame</FieldLabel>
        <OptionTiles<QrFrameOption>
          label="Frame"
          value={style.frame}
          onChange={(frame) => onChange({ frame })}
          options={FRAME_OPTIONS}
        />
      </Stack>

      <Stack gap={1}>
        <Text size="sm">{print.title}</Text>
        <Text size="body-sm" tone="text-muted">
          {print.note}
        </Text>
      </Stack>
    </Stack>
  )
}
