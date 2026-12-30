import { CheckCircle2, XCircle } from '@icons'

export interface SnapTipsCardProps {
  /** The checklist under the two example tiles. */
  tips: ReadonlyArray<string>
  className?: string
}

/** A flat menu page: header bar + rows of dish/price lines. `blur` tilts and softens it (the bad example). */
function MenuSheet({ bad }: { bad?: boolean }) {
  return (
    <svg viewBox="0 0 120 84" width="100%" height="100%" aria-hidden="true" style={{ display: 'block' }}>
      <g transform={bad ? 'rotate(-12 60 42) translate(4 4)' : undefined} style={bad ? { filter: 'blur(0.6px)' } : undefined}>
        <rect x="34" y="6" width="52" height="68" rx="4" fill="#fff" stroke="#d8d6d0" />
        <rect x="46" y="13" width="28" height="4" rx="2" fill="#1e3a8a" />
        {[24, 31, 38, 45, 52, 59].map((y, i) => (
          <g key={y}>
            <rect x="40" y={y} width={i % 2 ? 22 : 28} height="2.5" rx="1.2" fill={i === 2 ? '#e8672a' : '#9aa6c9'} />
            <rect x="72" y={y} width="9" height="2.5" rx="1.2" fill={bad ? '#c9c9c9' : '#1e3a8a'} />
          </g>
        ))}
      </g>
    </svg>
  )
}

/**
 * SnapTipsCard — "For the best results" on the AI-Snap photos step (Figma 6060:30436): two illustrated
 * examples ("Flat and bright" ✓ / "Blurry or cut off" ✗) above a checklist of shooting tips.
 */
export function SnapTipsCard({ tips, className }: Readonly<SnapTipsCardProps>) {
  return (
    <div className={`flex flex-col gap-4 rounded-[20px] bg-page p-5${className ? ` ${className}` : ''}`}>
      <p className="text-[16px] leading-6 font-semibold text-text">For the best results</p>
      <div className="grid grid-cols-2 gap-3">
        <figure className="m-0 flex flex-col gap-2">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[12px] bg-brand-muted">
            <MenuSheet />
            <span className="absolute bottom-1.5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-pill bg-panel px-2 py-0.5 text-[10px] leading-4 font-medium whitespace-nowrap text-text shadow-sm">
              <CheckCircle2 size={11} className="text-positive" />
              All prices readable
            </span>
          </div>
          <figcaption className="flex items-center gap-1.5 text-[13px] leading-[18px] font-medium text-text">
            <CheckCircle2 size={16} className="text-positive" />
            Flat and bright
          </figcaption>
        </figure>
        <figure className="m-0 flex flex-col gap-2">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[12px] bg-badge-bg">
            <MenuSheet bad />
            <span className="absolute bottom-1.5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-pill bg-panel px-2 py-0.5 text-[10px] leading-4 font-medium whitespace-nowrap text-text shadow-sm">
              <XCircle size={11} className="text-negative" />
              Can’t read prices
            </span>
          </div>
          <figcaption className="flex items-center gap-1.5 text-[13px] leading-[18px] font-medium text-text">
            <XCircle size={16} className="text-negative" />
            Blurry or cut off
          </figcaption>
        </figure>
      </div>
      <ul className="m-0 flex list-none flex-col gap-3 border-t border-border p-0 pt-4">
        {tips.map((tip) => (
          <li key={tip} className="flex items-start gap-2 text-[13px] leading-[18px] text-text-muted">
            <CheckCircle2 size={15} className="mt-px shrink-0" />
            {tip}
          </li>
        ))}
      </ul>
    </div>
  )
}
