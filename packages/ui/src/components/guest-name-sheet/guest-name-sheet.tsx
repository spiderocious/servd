import { useEffect, useRef } from 'react'
import { User } from '../../icons'

export interface GuestNameSheetProps {
  /** The restaurant's name, named in the sentence under the title. */
  restaurantName?: string
  /** The name being typed. */
  value: string
  onChange: (value: string) => void
  /** Inline problem ("Please enter your name."). */
  error?: string | null
  onSubmit: () => void
}

/**
 * GuestNameSheet — "What's your name?": the gate a table shows when its owner turned on *Ask for the guest's
 * name before ordering*. A grab-handle bottom sheet on phone, a centred card on tablet/desktop (same shell as
 * `CallWaiterSheet`). It is deliberately **not dismissible** — no close button, scrim taps and Escape do
 * nothing — because the guest must give a name to carry on. The field is focused on open; Enter submits.
 */
export function GuestNameSheet({ restaurantName, value, onChange, error, onSubmit }: Readonly<GuestNameSheetProps>) {
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-overlay md:items-center md:p-4">
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="guest-name-title"
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit()
        }}
        className="flex w-full max-w-[440px] flex-col gap-4 rounded-t-3xl bg-panel px-4 pb-4 pt-3 shadow-[0_24px_48px_-12px_#00000040] md:rounded-3xl md:p-5"
      >
        <span aria-hidden="true" className="mx-auto h-1 w-9 rounded-full bg-border-strong md:hidden" />

        <div className="flex flex-col gap-2">
          <h2 id="guest-name-title" className="font-display text-[26px] leading-[30px] text-text">
            What’s your name?
          </h2>
          <p className="text-sm leading-5 text-text-muted">
            {restaurantName ? `${restaurantName} asks` : 'This table asks'} for your name before you order, so the team knows who each order is for.
          </p>
        </div>

        <label className="flex flex-col gap-1 rounded-xl bg-page px-4 py-3.5">
          <span className="text-sm font-medium leading-5 text-text">Your name</span>
          <input
            ref={inputRef}
            value={value}
            maxLength={40}
            autoComplete="given-name"
            onChange={(e) => onChange(e.target.value)}
            placeholder="e.g. Tunde"
            aria-invalid={error ? true : undefined}
            className="bg-transparent text-[15px] leading-5 text-text outline-none placeholder:text-text-muted"
          />
        </label>

        {error ? (
          <p role="alert" className="text-sm text-text-danger">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          className="flex h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-pill bg-brand px-5 text-[15px] font-semibold leading-5 text-text-on-dark hover:bg-brand-hover"
        >
          <User size={16} aria-hidden="true" />
          Continue
        </button>
      </form>
    </div>
  )
}
