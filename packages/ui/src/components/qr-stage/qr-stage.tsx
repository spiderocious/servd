import { cn } from '@servd/core'
import { Pencil } from '@icons'
import { QrArt } from '../qr-art/qr-art'
import type { QrFrame } from '../qr-art/qr-card-svg'

export interface QrStageProps {
  /** The encoded guest URL. */
  value: string
  /** Code colour, `#RRGGBB`. */
  colour: string
  /** Centre logo tile on/off. */
  logo: boolean
  /** The business logo shown in the centre tile (falls back to the Servd "S" mark). */
  logoUrl?: string | null
  /** Printed frame around the code. */
  frame: QrFrame
  /** Call-to-action printed above the code. */
  cta: string
  /** The table's name, printed under the code. */
  caption: string
  /** The human-readable link, printed under the caption. */
  link: string
  /** Shows the pencil button (top-right) and runs this when pressed. */
  onEdit?: () => void
  /** Accessible name of the pencil button. */
  editLabel?: string
  className?: string
}

const FRAME_CLASS: Record<QrFrame, string> = {
  none: '',
  card: 'rounded-[14px] border border-border bg-panel px-[18px] py-[14px] shadow-card',
  tent: 'overflow-hidden rounded-[14px] border border-border bg-panel px-[18px] pt-[14px] pb-[22px] shadow-card',
  sticker: 'rounded-[28px] border-[3px] bg-panel px-[18px] py-[14px]',
}

/**
 * QrStage — the live preview of a table's QR card on a dotted "stage": the framed card (call-to-action,
 * branded code, table name, link) centred on a bordered, dot-grid surface, with an optional pencil button
 * in the corner. Figma "QR code" stage (2165:13947). The card always renders on a light surface so the
 * code scans, whatever the page theme. `buildQrCardSvg` produces the matching print/download artwork.
 */
export function QrStage({
  value,
  colour,
  logo,
  logoUrl,
  frame,
  cta,
  caption,
  link,
  onEdit,
  editLabel = 'Edit QR code',
  className,
}: Readonly<QrStageProps>) {
  return (
    <div
      className={cn('relative h-[300px] w-full overflow-hidden rounded-[12px] border border-border bg-panel', className)}
      style={{
        backgroundImage: 'radial-gradient(var(--color-border-subtle) 1px, transparent 1px)',
        backgroundSize: '16px 16px',
      }}
    >
      <div
        className={cn('absolute left-1/2 top-[15px] flex -translate-x-1/2 flex-col items-center gap-2.5', FRAME_CLASS[frame])}
        style={frame === 'sticker' ? { borderColor: colour } : undefined}
      >
        {frame !== 'none' ? (
          <p className="whitespace-nowrap text-[15px] leading-5 tracking-[-0.4%]" style={{ color: colour }}>
            {cta}
          </p>
        ) : null}
        <div className={cn(frame === 'none' && 'rounded-[12px] bg-panel p-3 shadow-card')}>
          <QrArt value={value} color={colour} logo={logo} logoUrl={logoUrl ?? null} label={`QR code for ${caption}`} />
        </div>
        {frame !== 'none' ? (
          <div className="flex flex-col items-center gap-px whitespace-nowrap">
            <p className="text-base font-medium leading-6 tracking-[-0.6%] text-text">{caption}</p>
            <p className="text-[13px] leading-[18px] tracking-[-0.2%] text-text-muted">{link}</p>
          </div>
        ) : null}
        {frame === 'tent' ? (
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2" style={{ backgroundColor: colour }} />
        ) : null}
      </div>
      {onEdit ? (
        <button
          type="button"
          onClick={onEdit}
          aria-label={editLabel}
          className="absolute right-2 top-2 flex size-[34px] items-center justify-center rounded-[8px] border border-border bg-panel text-text transition-colors hover:bg-action-secondary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
        >
          <Pencil size={18} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  )
}
