import { FieldLabel, QrStage, Stack } from '@servd/ui'
import { useBusinessProfile } from '../../../app/shell/api/use-business'
import type { QrStyle } from '../types/tables'
import { QrStyleControls } from './qr-style-controls'

export interface QrDesignerProps {
  /** The full guest URL the code encodes. */
  url: string
  /** The link as printed (no scheme). */
  link: string
  /** The table's name, printed under the code unless the style has its own label. */
  tableLabel: string
  style: QrStyle
  onChange: (patch: Partial<QrStyle>) => void
  /** Shows the pencil button on the stage. */
  onEdit?: () => void
}

/** The live QR preview plus its styling controls — shared by the New-table QR step and the details modal. */
export function QrDesigner({ url, link, tableLabel, style, onChange, onEdit }: Readonly<QrDesignerProps>) {
  const logoUrl = useBusinessProfile().data?.logoUrl ?? null
  return (
    <Stack gap={5}>
      <Stack gap={2}>
        <FieldLabel help="Guests scan this code at the table to open the menu, order and pay.">QR code</FieldLabel>
        <QrStage
          value={url}
          colour={style.colour}
          logo={style.logo}
          logoUrl={logoUrl}
          frame={style.frame}
          cta={style.cta}
          caption={style.label || tableLabel}
          link={link}
          {...(onEdit ? { onEdit } : {})}
        />
      </Stack>
      <QrStyleControls style={style} onChange={onChange} />
    </Stack>
  )
}
