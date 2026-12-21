import { cn } from '@servd/core'
import type { ReactNode } from 'react'
import { Sun, Moon, Monitor } from '../../icons'

export type AppearanceChoice = 'light' | 'dark' | 'system'

export interface AppearancePickerProps {
  /** The currently-selected choice. */
  value: AppearanceChoice
  /** Called when the guest picks a choice. */
  onChange: (choice: AppearanceChoice) => void
  /**
   * Layout. `'sheet'` = the phone bottom sheet (Figma 2036:1374): full title + subtitle + close, 60px
   * rows with the phone-worded hints. `'popover'` = the desktop popover (Figma 2036:5534): compact title
   * "Saved on this device", 58px rows with the short hints. `'none'` = just the option rows. Default `'sheet'`.
   */
  header?: 'sheet' | 'popover' | 'none'
  /** Optional close affordance in the sheet header (the ✕). Omitted on the popover. */
  onClose?: () => void
  className?: string
}

interface Option {
  key: AppearanceChoice
  label: string
  hint: string
  icon: ReactNode
}

const OPTIONS: Option[] = [
  { key: 'light', label: 'Light', hint: 'Bright and clear in daylight', icon: <Sun size={20} /> },
  { key: 'dark', label: 'Dark', hint: 'Easier on the eyes in a dim room', icon: <Moon size={20} /> },
  { key: 'system', label: 'System', hint: "Follows your phone's setting", icon: <Monitor size={20} /> },
]

/** The desktop popover's shorter hints (Figma 2036:5534). */
const POPOVER_HINTS: Record<AppearanceChoice, string> = {
  light: 'Bright and clear',
  dark: 'Easier in a dim room',
  system: 'Match my device',
}

/**
 * AppearancePicker — the guest Light / Dark / System theme chooser (Figma 2036:1374). The SAME option
 * rows render in a mobile bottom sheet (`header="sheet"`, full title + subtitle + close) and in a
 * desktop popover (`header="none"`, rows only) per the Figma component note. Each row is a selectable
 * card: a tinted brand fill + brand border + filled radio when selected, a bordered panel otherwise.
 * Theme-only (icons + tokens); the guest app owns the actual preference state + persistence.
 */
export function AppearancePicker({ value, onChange, header = 'sheet', onClose, className }: Readonly<AppearancePickerProps>) {
  return (
    <div className={cn('flex w-full flex-col', header === 'popover' ? 'gap-3' : 'gap-5', className)}>
      {header === 'sheet' ? (
        <div className="flex w-full items-start gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p className="font-display text-[24px] leading-[28px] text-text">Appearance</p>
            <p className="text-[13px] leading-[18px] text-text-muted">
              Pick how the menu looks on this phone. We&rsquo;ll remember it next time you scan.
            </p>
          </div>
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex size-8 shrink-0 items-center justify-center rounded-[16px] bg-nav-item-active text-text-muted transition-colors hover:bg-border"
            >
              <XGlyph />
            </button>
          ) : null}
        </div>
      ) : null}

      {header === 'popover' ? (
        <div className="flex w-full flex-col gap-0.5">
          <p className="font-display text-lg leading-6 text-text">Appearance</p>
          <p className="text-[13px] leading-[18px] text-text-muted">Saved on this device</p>
        </div>
      ) : null}

      <div className={cn('flex w-full flex-col', header === 'popover' ? 'gap-2' : 'gap-2.5')} role="radiogroup" aria-label="Appearance">
        {OPTIONS.map((opt) => {
          const selected = opt.key === value
          return (
            <button
              key={opt.key}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(opt.key)}
              className={cn(
                'flex w-full cursor-pointer items-center gap-3 px-4 text-left transition-colors',
                header === 'popover' ? 'h-[58px] rounded-xl' : 'h-[60px] rounded-[14px]',
                selected
                  ? 'border-[1.5px] border-brand bg-brand-muted'
                  : 'border border-border bg-panel hover:bg-page',
              )}
            >
              <span className={cn('shrink-0', selected ? 'text-brand' : 'text-text-muted')} aria-hidden="true">
                {opt.icon}
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-[15px] font-medium leading-5 text-text">{opt.label}</span>
                <span className="text-[12px] leading-4 text-text-muted">{header === 'popover' ? POPOVER_HINTS[opt.key] : opt.hint}</span>
              </span>
              <span
                className={cn(
                  'flex size-5 shrink-0 items-center justify-center rounded-full border-[1.5px]',
                  selected ? 'border-brand' : 'border-border',
                )}
                aria-hidden="true"
              >
                {selected ? <span className="size-2.5 rounded-full bg-brand" /> : null}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/** Inline ✕ (avoids an icon import for this one piece of chrome). */
function XGlyph() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
    </svg>
  )
}
