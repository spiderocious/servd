import { cn } from '@servd/core'
import { useRef, type ChangeEvent, type KeyboardEvent, type ClipboardEvent } from 'react'

export interface OtpInputProps {
  length?: number
  value: string
  onChange: (value: string) => void
  disabled?: boolean
  error?: string
  /** Mask the digits (a PIN, not a one-time code): password boxes, no one-time-code autofill. */
  mask?: boolean
  className?: string
}

/**
 * OtpInput — a one-time-code field: `length` single-digit boxes with full keyboard flow (type to
 * advance, Backspace to go back, arrow keys, paste the whole code), a hidden `autocomplete="one-time-
 * code"` field for OS autofill, and an `error` border. Ported from the old frontend
 * `ui/components/otp-input.tsx`; same design + behavior (all handlers preserved), Tailwind in v4
 * shorthand; the `h-[56px] md:h-[64px]` / `rounded-[12px]` geometry kept exact.
 */
export function OtpInput({
  length = 6,
  value,
  onChange,
  disabled = false,
  error,
  mask = false,
  className,
}: Readonly<OtpInputProps>) {
  const inputsRef = useRef<(HTMLInputElement | null)[]>([])

  const digits = Array.from({ length }, (_, i) => value[i] ?? '')

  function focusNext(index: number) {
    if (index < length - 1) inputsRef.current[index + 1]?.focus()
  }

  function focusPrev(index: number) {
    if (index > 0) inputsRef.current[index - 1]?.focus()
  }

  function handleChange(index: number, e: ChangeEvent<HTMLInputElement>) {
    const char = e.target.value.replace(/\D/g, '').slice(-1)
    const next = digits.slice()
    next[index] = char
    const joined = next.join('').replace(/\s/g, '')
    onChange(joined)
    if (char) focusNext(index)
  }

  function handleKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace') {
      if (!digits[index]) {
        focusPrev(index)
      } else {
        const next = digits.slice()
        next[index] = ''
        onChange(next.join(''))
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      focusPrev(index)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      focusNext(index)
    }
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length)
    onChange(pasted)
    const nextIndex = Math.min(pasted.length, length - 1)
    inputsRef.current[nextIndex]?.focus()
  }

  return (
    <div role="group" aria-label="One-time code" className={cn('flex w-full gap-[8px] md:gap-[10px]', className)}>
      {mask ? null : (
        <input
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          value={value}
          onChange={() => undefined}
          className="sr-only"
          aria-hidden="true"
          tabIndex={-1}
        />
      )}
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            inputsRef.current[i] = el
          }}
          type={mask ? 'password' : 'text'}
          inputMode="numeric"
          autoComplete={mask ? 'off' : undefined}
          pattern="[0-9]*"
          maxLength={1}
          value={digit.trim()}
          disabled={disabled}
          aria-label={`Digit ${i + 1} of ${length}`}
          aria-invalid={error ? true : undefined}
          onChange={(e) => handleChange(i, e)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          className={cn(
            'h-[56px] min-w-0 flex-1 rounded-[12px] text-center text-[26px] font-medium leading-[32px] md:h-[64px]',
            'border bg-panel text-text outline-none transition-colors',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error
              ? 'border-negative'
              : 'border-border focus:border-2 focus:border-brand focus:caret-brand',
          )}
        />
      ))}
    </div>
  )
}
