import { useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@servd/core'
import { Check, ChevronDown } from '@icons'

export interface MultiSelectOption {
  value: string
  label: string
  /** Muted second line, e.g. "Mon to Fri · 11am to 4pm". */
  description?: ReactNode
}

export interface MultiSelectProps {
  options: MultiSelectOption[]
  /** The selected option values. */
  values: string[]
  onChange: (values: string[]) => void
  /** Shown in the trigger when nothing is selected. */
  placeholder?: string
  /** Shown inside the panel when `options` is empty. */
  emptyText?: string
  /** Accessible name of the listbox. */
  label: string
  id?: string
  disabled?: boolean
  className?: string
}

/**
 * MultiSelect — a field that shows the chosen options as a comma-separated line and opens a checklist panel
 * to change them (the panel stays open while you tick several). Figma "Menu groups on this table" field
 * (198:50100). Closes on Escape or an outside click; the trigger is a real `<button>` (`aria-haspopup=
 * "listbox"`), each row a `role="option"` button with `aria-selected`.
 */
export function MultiSelect({
  options,
  values,
  onChange,
  placeholder = 'Select…',
  emptyText = 'Nothing to choose from yet.',
  label,
  id,
  disabled = false,
  className,
}: Readonly<MultiSelectProps>) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const listId = useId()

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKey, true)
    }
  }, [open])

  const selectedLabels = options.filter((o) => values.includes(o.value)).map((o) => o.label)
  const toggle = (value: string) =>
    onChange(values.includes(value) ? values.filter((v) => v !== value) : [...values, value])

  return (
    <div ref={rootRef} className={cn('relative w-full', className)}>
      <button
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={label}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'flex h-10 w-full items-center gap-2 rounded-input border bg-panel px-3 text-left text-sm leading-5 tracking-[-0.4%] outline-none transition-colors',
          'focus-visible:border-border-focus focus-visible:ring-1 focus-visible:ring-border-focus disabled:cursor-not-allowed disabled:opacity-50',
          open ? 'border-border-focus ring-1 ring-border-focus' : 'border-border',
        )}
      >
        <span className={cn('min-w-0 flex-1 truncate', selectedLabels.length ? 'text-text' : 'text-text-muted')}>
          {selectedLabels.length ? selectedLabels.join(', ') : placeholder}
        </span>
        <ChevronDown size={18} aria-hidden="true" className={cn('shrink-0 text-text-muted transition-transform', open && 'rotate-180')} />
      </button>

      {open ? (
        <div
          id={listId}
          role="listbox"
          aria-multiselectable="true"
          aria-label={label}
          className="absolute left-0 right-0 top-full z-20 mt-1.5 max-h-64 overflow-y-auto rounded-card border border-border bg-panel p-1 shadow-modal"
        >
          {options.length === 0 ? <p className="px-3 py-2.5 text-sm text-text-muted">{emptyText}</p> : null}
          {options.map((opt) => {
            const on = values.includes(opt.value)
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={on}
                onClick={() => toggle(opt.value)}
                className="flex w-full items-center gap-3 rounded-input px-3 py-2 text-left transition-colors hover:bg-page focus-visible:bg-page focus-visible:outline-none"
              >
                <span
                  className={cn(
                    'flex size-[18px] shrink-0 items-center justify-center rounded-[5px] border-[1.5px]',
                    on ? 'border-brand bg-brand text-white' : 'border-text-muted bg-panel',
                  )}
                >
                  {on ? <Check size={12} aria-hidden="true" /> : null}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-medium leading-5 text-text">{opt.label}</span>
                  {opt.description ? <span className="truncate text-xs leading-4 text-text-muted">{opt.description}</span> : null}
                </span>
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
