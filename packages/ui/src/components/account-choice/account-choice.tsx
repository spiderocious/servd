import type { ReactNode } from 'react'
import { cn } from '@servd/core'

export interface AccountChoiceProps {
  /** Primary line, e.g. "GTBank •••• 4821". */
  title: string
  /** Secondary line, e.g. "Peppersoup Villa Ltd · Default". */
  subtitle?: string
  /** Leading mark (a `BankMark`). */
  mark?: ReactNode
  selected: boolean
  /** Not selectable (e.g. a new account still in its cooldown); the subtitle should say why. */
  disabled?: boolean
  onSelect: () => void
  className?: string
  /** Radio-group name, so the browser groups the choices. */
  name?: string
}

/**
 * AccountChoice — one radio card in a "Send to" list: a radio dot, a bank mark, a title and a subtitle. The
 * selected card takes a brand border and a tinted surface; a disabled one is greyed. A native radio underneath
 * keeps keyboard + screen-reader behaviour.
 */
export function AccountChoice({ title, subtitle, mark, selected, disabled = false, onSelect, className, name = 'account-choice' }: Readonly<AccountChoiceProps>) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-center gap-[12px] rounded-input border px-[14px] py-[12px] transition-colors',
        selected ? 'border-brand bg-brand-muted' : 'border-border bg-panel hover:bg-page',
        disabled && 'cursor-not-allowed opacity-50 hover:bg-panel',
        className,
      )}
    >
      <input type="radio" name={name} checked={selected} disabled={disabled} onChange={onSelect} className="peer sr-only" />
      <span
        aria-hidden="true"
        className={cn('flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border', selected ? 'border-brand bg-brand' : 'border-border bg-panel')}
      >
        {selected ? <span className="h-[6px] w-[6px] rounded-full bg-panel" /> : null}
      </span>
      {mark}
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-[14px] leading-5 font-medium text-text">{title}</span>
        {subtitle ? <span className="truncate text-[12px] leading-4 text-text-muted">{subtitle}</span> : null}
      </span>
    </label>
  )
}
