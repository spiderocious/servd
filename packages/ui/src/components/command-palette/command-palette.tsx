import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@servd/core'
import { Search } from '@icons'

export interface CommandPaletteProps {
  /** Whether the palette is open. */
  open: boolean
  /** Close request (Esc, scrim click, Esc chip). */
  onClose: () => void
  /** Search query (controlled). */
  query: string
  onQueryChange: (q: string) => void
  /** Placeholder for the search input. */
  placeholder?: string
  /**
   * The results region — the consumer renders grouped results / an empty state from `query`. The
   * palette owns the shell, input, scrim, Esc, and focus; the consumer owns the results + what a result
   * does (navigation is app logic).
   */
  children?: ReactNode
  className?: string
}

/**
 * CommandPalette — the ⌘K search overlay: a top-anchored panel with a search input (leading glyph + an
 * Esc chip) and a results region. Built from the owner shell SearchModal (`owner-shell.tsx:231`). The
 * Modal shell is otherwise a MATCH; this is the palette body the library lacked (RFC #6 #20). Portalled
 * to `document.body`; the consumer supplies results via `children` and owns result actions.
 */
export function CommandPalette({
  open,
  onClose,
  query,
  onQueryChange,
  placeholder = 'Search…',
  children,
  className,
}: Readonly<CommandPaletteProps>) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    inputRef.current?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[200] flex items-start justify-center pt-[80px]">
      <button type="button" aria-label="Close search" className="absolute inset-0 bg-overlay" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className={cn('relative mx-[16px] w-full max-w-[560px] overflow-hidden rounded-[16px] bg-panel shadow-modal', className)}
      >
        <div className="flex items-center gap-[12px] border-b border-border px-[16px] py-[14px]">
          <Search size={18} className="shrink-0 text-text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={placeholder}
            className="flex-1 bg-transparent text-[16px] text-text outline-none placeholder:text-text-muted"
          />
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-[6px] bg-page px-[8px] py-[4px] text-xs font-medium text-text-muted transition-colors hover:bg-border"
          >
            Esc
          </button>
        </div>
        <div className="max-h-[50vh] overflow-y-auto">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
