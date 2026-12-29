import { cn } from '@servd/core'

export type AppearancePreviewMode = 'light' | 'system' | 'dark'

export interface AppearancePreviewCardProps {
  /** Which theme the miniature window illustrates. `system` shows light and dark side by side. */
  mode: AppearancePreviewMode
  label: string
  selected?: boolean
  onClick?: () => void
  className?: string
}

/** The mini "window" skeleton. Colours are fixed on purpose: the card ILLUSTRATES a theme, so it must
 * look the same whichever theme the page is currently in. */
function Skeleton({ tone }: Readonly<{ tone: 'light' | 'dark' }>) {
  const dark = tone === 'dark'
  return (
    <div className="h-full w-full px-3 pt-2.5" style={{ background: dark ? '#1B1B1D' : '#FFFFFF' }}>
      <div className="mb-3 flex gap-1">
        <span className="size-1.5 rounded-full" style={{ background: '#FF5F57' }} />
        <span className="size-1.5 rounded-full" style={{ background: '#FEBC2E' }} />
        <span className="size-1.5 rounded-full" style={{ background: '#28C840' }} />
      </div>
      <div className="flex flex-col gap-2">
        {[80, 48, 64].map((w) => (
          <span key={w} className="h-1 rounded-full" style={{ width: `${w}%`, background: dark ? '#3A3A3D' : '#DCDCDC' }} />
        ))}
      </div>
    </div>
  )
}

/**
 * AppearancePreviewCard — a selectable theme card: a miniature window preview (light, dark, or half
 * and half for "system") above a radio + label. `role="radio"` + `aria-checked`. Group in a
 * `role="radiogroup"`. Figma: Settings → Preferences → Appearance (B-01).
 */
export function AppearancePreviewCard({ mode, label, selected = false, onClick, className }: Readonly<AppearancePreviewCardProps>) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      className={cn(
        'flex min-w-0 flex-1 flex-col overflow-hidden rounded-card border bg-panel text-left transition-colors',
        selected ? 'border-brand ring-1 ring-brand' : 'border-border hover:bg-page',
        className,
      )}
    >
      <div className="bg-page px-3 pt-3">
        <div className="relative h-[76px] overflow-hidden rounded-t-[8px]">
          {mode === 'system' ? (
            <>
              <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden"><div className="h-full w-[200%]"><Skeleton tone="light" /></div></div>
              <div className="absolute inset-y-0 right-0 w-1/2" style={{ background: '#1B1B1D' }} />
            </>
          ) : (
            <Skeleton tone={mode} />
          )}
        </div>
      </div>
      <div className="flex items-center gap-2.5 px-3 py-3">
        <span
          aria-hidden="true"
          className={cn(
            'flex size-5 shrink-0 items-center justify-center rounded-full border-2',
            selected ? 'border-brand' : 'border-border-strong',
          )}
        >
          {selected ? <span className="size-2.5 rounded-full bg-brand" /> : null}
        </span>
        <span className="text-[15px] leading-5 text-text">{label}</span>
      </div>
    </button>
  )
}
