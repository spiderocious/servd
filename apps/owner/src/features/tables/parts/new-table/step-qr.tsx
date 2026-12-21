import type { QrStyle } from '../../types/tables'
import { QrDesigner } from '../../widgets/qr-designer'

export interface StepQrProps {
  /** What the preview code encodes (the suggested link — the real code is minted on create). */
  url: string
  link: string
  tableLabel: string
  style: QrStyle
  onChange: (patch: Partial<QrStyle>) => void
}

/** Step 3 — style the code guests scan: a live preview with colour, logo and frame. */
export function StepQr({ url, link, tableLabel, style, onChange }: Readonly<StepQrProps>) {
  return <QrDesigner url={url} link={link} tableLabel={tableLabel} style={style} onChange={onChange} />
}
