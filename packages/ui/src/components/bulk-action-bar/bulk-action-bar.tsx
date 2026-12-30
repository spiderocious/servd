import type { ReactNode } from 'react'
import { cn } from '@servd/core'
import { X } from '@icons'

export interface BulkAction {
  /** Stable key + label. */
  label: string
  icon?: ReactNode
  onSelect: () => void
  /** Destructive register (red) — rendered after a divider. */
  destructive?: boolean
  disabled?: boolean
}

export interface BulkActionBarProps {
  /** How many rows are selected — the count chip. */
  count: number
  actions: ReadonlyArray<BulkAction>
  /** Clears the selection (the ✕ at the end). */
  onClear: () => void
  className?: string
}

/**
 * BulkActionBar — the dark floating bar that appears while table rows are selected (Figma Tables ›
 * bulk select): "[10] selected │ Download QR codes · Menu groups · Move to area · Pause ordering │ Delete ✕".
 * Fixed to the bottom-centre of the viewport; on a phone it spans the width and the actions scroll
 * sideways. Presentational — the caller supplies the actions and what each does.
 */
export function BulkActionBar({ count, actions, onClear, className }: Readonly<BulkActionBarProps>) {
  if (count <= 0) return null
  const normal = actions.filter((a) => !a.destructive)
  const danger = actions.filter((a) => a.destructive)
  const item = (a: BulkAction) => (
    <button
      key={a.label}
      type="button"
      disabled={a.disabled}
      onClick={a.onSelect}
      className={cn(
        'flex shrink-0 cursor-pointer items-center gap-2 rounded-pill border-0 bg-transparent px-3 py-2 text-[14px] leading-5 font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-50',
        a.destructive ? 'text-[#ff8a80] hover:bg-white/10' : 'text-white hover:bg-white/10',
      )}
    >
      {a.icon}
      {a.label}
    </button>
  )
  return (
    <div
      role="toolbar"
      aria-label={`${count} selected`}
      className={cn(
        'fixed bottom-[76px] left-1/2 md:bottom-4 z-[55] flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-1 rounded-[16px] bg-[#1a1a1f] px-3 py-2.5 text-white shadow-modal',
        className,
      )}
    >
      <span className="flex shrink-0 items-center gap-2 pr-2 text-[14px] leading-5">
        <span className="rounded-pill bg-white px-2 py-0.5 text-[13px] leading-[18px] font-semibold text-[#1a1a1f]">{count}</span>
        selected
      </span>
      <span aria-hidden="true" className="h-6 w-px shrink-0 bg-white/20" />
      <div className="flex min-w-0 items-center gap-0.5 overflow-x-auto">
        {normal.map(item)}
        {danger.length > 0 ? <span aria-hidden="true" className="mx-1 h-6 w-px shrink-0 bg-white/20" /> : null}
        {danger.map(item)}
      </div>
      <button
        type="button"
        aria-label="Clear selection"
        onClick={onClear}
        className="ml-1 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border-0 bg-white/10 text-white hover:bg-white/20"
      >
        <X size={18} />
      </button>
    </div>
  )
}
