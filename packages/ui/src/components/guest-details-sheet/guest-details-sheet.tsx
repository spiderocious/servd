import { useEffect, useRef } from 'react'
import { User } from '../../icons'

export interface GuestDetailsSheetProps {
  /** The restaurant's name, named in the "why we're asking" sentence under the title. */
  restaurantName?: string
  /** The name being typed. */
  name: string
  onNameChange: (value: string) => void
  /** The phone being typed. */
  phone: string
  onPhoneChange: (value: string) => void
  /** Inline problem on the phone field ("Enter a valid phone number."). */
  phoneError?: string | null
  /** The email being typed (optional — used to send a receipt). */
  email?: string
  onEmailChange?: (value: string) => void
  /** Inline problem on the email field. */
  emailError?: string | null
  /** Save whatever was entered (all optional) and continue. */
  onSubmit: () => void
  /** Continue without sharing anything. */
  onSkip: () => void
}

/**
 * GuestDetailsSheet — "Can we take your details?": the consent step a table shows when its owner turned on
 * *Ask for guest details*. A grab-handle bottom sheet on phone, a centred card on tablet/desktop (same shell
 * as `GuestNameSheet`/`CallWaiterSheet`).
 *
 * Unlike `GuestNameSheet` this is a richer, **consent-based** sheet: it explains *why* it's asking, collects
 * **name and phone (both optional)**, and offers a clear **Skip** — the guest can share one field, both, or
 * none. Whatever they share is rendered dynamically on the owner's Customers screen; blanks never block the
 * order. (Sprint 019 F3. Separate component from `GuestNameSheet`, not a prop on it — per the codebase's
 * "a richer version is a new composable" rule.)
 */
export function GuestDetailsSheet({
  restaurantName,
  name,
  onNameChange,
  phone,
  onPhoneChange,
  phoneError,
  email,
  onEmailChange,
  emailError,
  onSubmit,
  onSkip,
}: Readonly<GuestDetailsSheetProps>) {
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-overlay md:items-center md:p-4">
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="guest-details-title"
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit()
        }}
        className="flex w-full max-w-[440px] flex-col gap-4 rounded-t-3xl bg-panel px-4 pb-4 pt-3 shadow-[0_24px_48px_-12px_#00000040] md:rounded-3xl md:p-5"
      >
        <span aria-hidden="true" className="mx-auto h-1 w-9 rounded-full bg-border-strong md:hidden" />

        <div className="flex flex-col gap-2">
          <h2 id="guest-details-title" className="font-display text-[26px] leading-[30px] text-text">
            Can we take your details?
          </h2>
          <p className="text-sm leading-5 text-text-muted">
            {restaurantName ? `${restaurantName} likes` : 'This restaurant likes'} to know who’s ordering, so
            they can look after you better. It’s optional — share what you like.
          </p>
        </div>

        <label className="flex flex-col gap-1 rounded-xl bg-page px-4 py-3.5">
          <span className="text-sm font-medium leading-5 text-text">Your name</span>
          <input
            ref={inputRef}
            value={name}
            maxLength={40}
            autoComplete="given-name"
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="e.g. Tunde"
            className="bg-transparent text-[15px] leading-5 text-text outline-none placeholder:text-text-muted"
          />
        </label>

        <label className="flex flex-col gap-1 rounded-xl bg-page px-4 py-3.5">
          <span className="text-sm font-medium leading-5 text-text">Phone number</span>
          <input
            value={phone}
            maxLength={20}
            inputMode="tel"
            autoComplete="tel"
            onChange={(e) => onPhoneChange(e.target.value)}
            placeholder="e.g. 0803 123 4567"
            aria-invalid={phoneError ? true : undefined}
            className="bg-transparent text-[15px] leading-5 text-text outline-none placeholder:text-text-muted"
          />
        </label>

        {phoneError ? (
          <p role="alert" className="text-sm text-text-danger">
            {phoneError}
          </p>
        ) : null}

        {onEmailChange ? (
          <label className="flex flex-col gap-1 rounded-xl bg-page px-4 py-3.5">
            <span className="text-sm font-medium leading-5 text-text">Email for a receipt</span>
            <input
              value={email ?? ''}
              maxLength={254}
              inputMode="email"
              autoComplete="email"
              onChange={(e) => onEmailChange(e.target.value)}
              placeholder="e.g. you@email.com"
              aria-invalid={emailError ? true : undefined}
              className="bg-transparent text-[15px] leading-5 text-text outline-none placeholder:text-text-muted"
            />
          </label>
        ) : null}

        {emailError ? (
          <p role="alert" className="text-sm text-text-danger">
            {emailError}
          </p>
        ) : null}

        <button
          type="submit"
          className="flex h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-pill bg-brand px-5 text-[15px] font-semibold leading-5 text-text-on-dark hover:bg-brand-hover"
        >
          <User size={16} aria-hidden="true" />
          Continue
        </button>

        <button
          type="button"
          onClick={onSkip}
          className="flex h-[44px] w-full cursor-pointer items-center justify-center rounded-pill px-5 text-[15px] font-medium leading-5 text-text-muted hover:bg-action-ghost-hover hover:text-text"
        >
          Skip for now
        </button>
      </form>
    </div>
  )
}
