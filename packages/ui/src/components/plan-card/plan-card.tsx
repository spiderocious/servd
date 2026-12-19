import { cn } from '@servd/core'
import { Check } from '@icons'

export interface PlanCardProps {
  name: string
  /** Pre-formatted price string. */
  price: string
  /** Period suffix, e.g. "/ year". */
  period?: string
  tagline: string
  /** Optional tag chip next to the name (e.g. "Popular"). */
  tag?: string
  /** Feature list shown under "What's included". */
  features: string[]
  ctaLabel?: string
  /** Brand-accented plan (filled header + primary CTA). */
  highlighted?: boolean
  /** Marks the chosen plan (brand border, CTA reads "Selected"). */
  selected?: boolean
  onSelect?: () => void
  className?: string
}

/**
 * PlanCard — a subscription plan card: a header (name, optional tag, price + period, tagline, CTA)
 * over a feature list. Ported from the old frontend `ui/components/plan-card.tsx`; same design +
 * behavior, the exact Figma geometry preserved (`rounded-[14px]`, `rounded-[6px]` tag, `px-[22px]`
 * sections, the negative `tracking-*`). Token colors → shorthands.
 */
export function PlanCard({
  name,
  price,
  period = '/ year',
  tagline,
  tag,
  features,
  ctaLabel = 'Start free month',
  highlighted = false,
  selected = false,
  onSelect,
  className,
}: Readonly<PlanCardProps>) {
  const accented = highlighted || selected
  return (
    <div
      className={cn(
        'flex flex-1 flex-col overflow-hidden rounded-[14px] bg-panel',
        accented ? 'border-2 border-brand' : 'border border-border',
        className,
      )}
    >
      <div
        className={cn(
          'flex flex-col gap-[8px] border-b border-border px-[22px] pt-[22px] pb-[20px]',
          highlighted && 'bg-brand-muted',
        )}
      >
        <div className="flex items-center gap-[8px]">
          <p className="text-[16px] font-medium leading-6 tracking-[-0.1px] text-text">{name}</p>
          {tag ? (
            <span className="inline-flex items-start rounded-[6px] bg-page px-[7px] py-[2px] text-[13px] leading-[18px] tracking-[-0.026px] text-text">
              {tag}
            </span>
          ) : null}
        </div>
        <div className="flex items-end gap-[6px] whitespace-nowrap">
          <span className="text-[28px] font-medium leading-[38px] tracking-[-0.56px] text-text">{price}</span>
          <span className="text-[13px] leading-[18px] tracking-[-0.026px] text-text-muted">{period}</span>
        </div>
        <p className="text-[13px] leading-[18px] tracking-[-0.026px] text-text-muted">{tagline}</p>
        <button
          type="button"
          onClick={onSelect}
          className={cn(
            'flex w-full items-center justify-center rounded-pill px-4 py-[9px] text-sm font-medium leading-5 tracking-[-0.056px] transition-colors',
            highlighted
              ? 'bg-brand text-white hover:bg-brand-hover'
              : 'border border-border bg-panel text-text hover:bg-page',
          )}
        >
          {selected ? 'Selected' : ctaLabel}
        </button>
      </div>

      <div className="flex flex-col gap-[10px] px-[22px] pt-[18px] pb-[22px]">
        <p className="text-[15px] leading-5 tracking-[-0.06px] text-text">What&apos;s included</p>
        {features.map((f) => (
          <div key={f} className="flex items-center gap-[8px]">
            <Check size={16} className="shrink-0 text-positive" />
            <span className="text-sm leading-5 tracking-[-0.056px] text-text">{f}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
