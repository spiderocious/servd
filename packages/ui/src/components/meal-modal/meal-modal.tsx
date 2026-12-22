import { useState } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@servd/core'
import { ChevronDown, Minus, Plus, Utensils, X } from '../../icons'

export interface MealOption {
  id: string
  label: string
  /** Pre-formatted price ("₦1,500.00" / "+₦300.00"), or empty. */
  price?: string
  soldOut?: boolean
}

export interface MealModalProps {
  /** Chips above the photo: the category and the dish tag. */
  tags: string[]
  imageUrl?: string | null
  name: string
  /** Pre-formatted live price (reflects the chosen variation + sides + qty-less unit). */
  price: string
  description?: string | null
  /** Variations (single-select). Hidden when empty. */
  variations: MealOption[]
  variationId: string | null
  onVariationChange: (id: string) => void
  /** Sides (multi-select). Hidden when empty. */
  sides: MealOption[]
  sideIds: string[]
  onSideToggle: (id: string) => void
  qty: number
  onQtyChange: (qty: number) => void
  /** Footer button label ("Add to cart" / "Out of stock"). */
  addLabel: string
  canAdd: boolean
  onAdd: () => void
  /** Preview mode: show everything, no picking, no stepper, no add button. */
  readOnly?: boolean
  onClose: () => void
}

/** A "Variation — Required" style row that opens to its options (Figma 2:2090). */
function Picker({
  title,
  hint,
  chosen,
  children,
  defaultOpen = false,
}: {
  title: string
  hint: string
  chosen?: string
  children: ReactNode
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={cn('flex w-full cursor-pointer items-center justify-end gap-12 bg-page p-4 text-left', open && 'border-b border-border')}
      >
        <span className="flex min-w-0 flex-1 flex-col gap-1 text-sm leading-5 tracking-[-0.09px]">
          <span className="text-text">{title}</span>
          <span className={chosen ? 'text-text' : 'text-text-muted'}>{chosen ?? hint}</span>
        </span>
        <ChevronDown size={16} className={cn('shrink-0 text-text-muted transition-transform', open ? 'rotate-180' : '')} aria-hidden="true" />
      </button>
      {open ? <ul className="flex flex-col bg-panel">{children}</ul> : null}
    </div>
  )
}

function OptionRow({ option, selected, kind, readOnly, onSelect }: { option: MealOption; selected: boolean; kind: 'radio' | 'check'; readOnly: boolean; onSelect: () => void }) {
  const disabled = option.soldOut || readOnly
  return (
    <li>
      <button
        type="button"
        role={kind === 'radio' ? 'radio' : 'checkbox'}
        aria-checked={selected}
        disabled={disabled}
        onClick={onSelect}
        className={cn(
          'flex w-full items-center gap-3 border-b-[0.5px] border-border px-4 py-3 text-left text-sm leading-5 last:border-b-0',
          !readOnly && !option.soldOut && 'cursor-pointer hover:bg-page',
          option.soldOut && 'opacity-50',
        )}
      >
        <span
          className={cn(
            'flex size-5 shrink-0 items-center justify-center border-[1.5px]',
            kind === 'radio' ? 'rounded-full' : 'rounded-md',
            selected ? 'border-brand' : 'border-border-strong',
          )}
          aria-hidden="true"
        >
          {selected ? <span className={cn('bg-brand', kind === 'radio' ? 'size-2.5 rounded-full' : 'size-2.5 rounded-sm')} /> : null}
        </span>
        <span className="min-w-0 flex-1 text-text">{option.label}</span>
        <span className="text-text-muted">{option.soldOut ? 'Out of stock' : option.price}</span>
      </button>
    </li>
  )
}

/**
 * MealModal — the dish detail (Figma 1:5697): a 453px modal on tablet/desktop, a bottom sheet on phone
 * (as tall as its content, capped at 85% of the screen, scrolling inside when longer). Tag chips, a 244px photo (fork-and-knife placeholder), the name in the display face, the live
 * price, a "Variation — Required" picker row that opens to its options (plus an optional Sides picker),
 * and a footer with a − qty + stepper (the + in brand) and a wide "Add to cart". `readOnly` is the owner
 * preview: everything visible, nothing pickable or orderable.
 */
export function MealModal({
  tags,
  imageUrl,
  name,
  price,
  description,
  variations,
  variationId,
  onVariationChange,
  sides,
  sideIds,
  onSideToggle,
  qty,
  onQtyChange,
  addLabel,
  canAdd,
  onAdd,
  readOnly = false,
  onClose,
}: Readonly<MealModalProps>) {
  const chosenVariation = variations.find((v) => v.id === variationId)
  const chosenSides = sides.filter((s) => sideIds.includes(s.id)).map((s) => s.label)

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-overlay md:items-center md:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-label={name}
        onClick={(e) => e.stopPropagation()}
        className="flex w-full flex-col overflow-hidden bg-panel shadow-[0_72px_128px_#0000000f,0_32px_56px_#0000000a,0_16px_30px_#0000000a,0_9px_16px_#00000008,0_4px_8px_#00000005,0_2px_4px_#00000005,0_0_0_1px_#0505050a] max-h-[85dvh] pb-[env(safe-area-inset-bottom)] md:max-h-[calc(100dvh-2rem)] md:w-[453px] md:rounded-3xl md:pb-0 max-md:rounded-t-3xl"
      >
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <div className="flex items-center justify-between gap-2 px-4 pt-4">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              {tags.map((t) => (
                <span key={t} className="inline-flex items-center rounded-pill bg-page px-4 py-1 text-xs font-medium leading-5 text-text">
                  {t}
                </span>
              ))}
            </div>
            <button type="button" onClick={onClose} aria-label="Close" className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-page text-text">
              <X size={16} />
            </button>
          </div>

          <div className="px-4 pt-4">
            <div className="relative h-[244px] w-full overflow-hidden rounded-lg bg-page">
              {imageUrl ? (
                <img src={imageUrl} alt={name} className="size-full object-cover" />
              ) : (
                <span className="flex size-full items-center justify-center text-text-disabled">
                  <Utensils size={32} aria-hidden="true" />
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1 px-4 pt-4">
            <h2 className="font-display text-base leading-[21px] text-text">{name}</h2>
            <p className="text-sm font-medium leading-[21px] tracking-[-0.09px] text-text-muted">{price}</p>
            {description ? <p className="pt-1 text-sm leading-5 text-text-muted">{description}</p> : null}
          </div>

          {variations.length > 0 || sides.length > 0 ? (
            <div className="flex flex-col gap-3 p-4">
              {variations.length > 0 ? (
                <Picker title="Variation" hint={readOnly ? 'Options' : 'Required'} {...(chosenVariation ? { chosen: `${chosenVariation.label}${chosenVariation.price ? ` · ${chosenVariation.price}` : ''}` } : {})} defaultOpen={readOnly}>
                  {variations.map((v) => (
                    <OptionRow key={v.id} option={v} kind="radio" readOnly={readOnly} selected={v.id === variationId} onSelect={() => onVariationChange(v.id)} />
                  ))}
                </Picker>
              ) : null}
              {sides.length > 0 ? (
                <Picker title="Sides" hint="Optional" {...(chosenSides.length > 0 ? { chosen: chosenSides.join(', ') } : {})} defaultOpen={readOnly}>
                  {sides.map((s) => (
                    <OptionRow key={s.id} option={s} kind="check" readOnly={readOnly} selected={sideIds.includes(s.id)} onSelect={() => onSideToggle(s.id)} />
                  ))}
                </Picker>
              ) : null}
            </div>
          ) : (
            <div className="h-4" />
          )}
        </div>

        {readOnly ? (
          <p className="border-t border-border px-4 py-4 text-sm text-text-muted">Preview only — ordering is turned off.</p>
        ) : (
          <div className="flex items-start justify-center gap-4 p-4">
            <div className="flex h-10 w-[129px] shrink-0 items-center justify-center gap-4">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={qty <= 1}
                onClick={() => onQtyChange(qty - 1)}
                className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-nav-item-active text-text disabled:cursor-default disabled:opacity-50"
              >
                <Minus size={20} />
              </button>
              <span className="min-w-0 flex-1 text-center text-sm font-medium leading-[21.6px] tracking-[-0.09px] text-text tabular-nums">{qty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => onQtyChange(Math.min(99, qty + 1))}
                className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-brand text-text-on-dark"
              >
                <Plus size={20} />
              </button>
            </div>
            <button
              type="button"
              onClick={onAdd}
              disabled={!canAdd}
              className="flex h-10 min-w-0 flex-1 cursor-pointer items-center justify-center rounded-pill bg-brand px-4 text-sm font-medium tracking-[-0.09px] text-text-on-dark transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              {addLabel}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
