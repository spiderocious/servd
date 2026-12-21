import { cn } from '@servd/core'
import { CheckCircle2, ChevronDown, Loader2, XCircle } from '@icons'

export type SlugStatus = 'idle' | 'checking' | 'available' | 'taken' | 'invalid'

export interface SlugInputProps {
  /** The fixed host/prefix shown on the left, e.g. "getservd.io/m". */
  domain: string
  /** The editable slug. */
  value: string
  onChange: (value: string) => void
  /** Availability of the current slug — drives the trailing icon + screen-reader text. */
  status?: SlugStatus
  /** Plain-language status for assistive tech, e.g. "That link is taken". */
  statusText?: string
  id?: string
  placeholder?: string
  disabled?: boolean
  'aria-label'?: string
  className?: string
}

/**
 * SlugInput — a compound "domain | slug" field for a short link, with a trailing availability tick.
 * The domain is fixed text (a real dropdown only makes sense with more than one domain); the slug is a
 * plain text input whose value is lower-cased/sanitised by the caller. Figma "Link input" (198:50117).
 */
export function SlugInput({
  domain,
  value,
  onChange,
  status = 'idle',
  statusText,
  id,
  placeholder,
  disabled = false,
  'aria-label': ariaLabel,
  className,
}: Readonly<SlugInputProps>) {
  const invalid = status === 'taken' || status === 'invalid'
  return (
    <div
      className={cn(
        'flex w-full items-stretch overflow-hidden rounded-input border bg-panel focus-within:ring-2 focus-within:ring-border-focus',
        invalid ? 'border-negative' : 'border-border',
        disabled && 'opacity-60',
        className,
      )}
    >
      <span className="flex h-[42px] shrink-0 items-center gap-2 px-3 text-sm leading-5 tracking-[-0.4%] text-text">
        <span className="truncate">{domain}</span>
        <ChevronDown size={18} aria-hidden="true" className="text-text-muted" />
      </span>
      <span className="flex h-[42px] min-w-0 flex-1 items-center gap-2 border-l border-border px-3">
        <input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          aria-label={ariaLabel}
          aria-invalid={invalid || undefined}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent text-sm leading-5 tracking-[-0.4%] text-text outline-none placeholder:text-text-muted"
        />
        {status === 'checking' ? <Loader2 size={18} aria-hidden="true" className="shrink-0 animate-spin text-text-muted" /> : null}
        {status === 'available' ? <CheckCircle2 size={18} aria-hidden="true" className="shrink-0 text-brand" /> : null}
        {invalid ? <XCircle size={18} aria-hidden="true" className="shrink-0 text-negative" /> : null}
        <span className="sr-only" role="status">
          {statusText ?? ''}
        </span>
      </span>
    </div>
  )
}
