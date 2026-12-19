import { cn } from '@servd/core'
import { MapPin } from '@icons'
import { Button } from '../../primitives/button/button'

export interface WelcomeSheetProps {
  restaurantName: string
  description?: string
  locationName?: string
  locationAddress?: string
  onContinue?: () => void
  className?: string
}

/**
 * WelcomeSheet — the guest "Welcome to {restaurant}" bottom-sheet panel: a decorative bowl, a
 * `font-display` uppercase title, intro copy, an optional location block, and a full-width Continue
 * button. Panel content only (host it in a `Drawer`). Ported from the old frontend
 * `ui/components/welcome-sheet.tsx`; same design + behavior, Tailwind v4 shorthand, inline
 * `font-display` style → the `font-display` utility.
 */
export function WelcomeSheet({
  restaurantName,
  description = 'You can check out the menu, add what you want to eat and checkout all from here',
  locationName,
  locationAddress,
  onContinue,
  className,
}: Readonly<WelcomeSheetProps>) {
  return (
    <div className={cn('flex flex-col rounded-t-drawer bg-panel px-5 pb-8 pt-6', className)}>
      {/* Illustrated bowl — decorative placeholder */}
      <div className="mb-5 flex justify-center">
        <div className="relative flex h-[140px] w-[140px] items-center justify-center">
          <div className="h-[70px] w-[100px] rounded-full bg-brand opacity-90" />
          <div className="absolute left-1/2 top-2 flex -translate-x-1/2 gap-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-6 w-0.5 rounded-full bg-brand opacity-50"
                style={{ transform: `rotate(${(i - 1) * 15}deg)` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Title */}
      <h2 className="font-display mb-2 text-[22px] font-bold uppercase leading-7 tracking-wide text-text">
        Welcome to the {restaurantName}
      </h2>
      <p className="mb-4 text-sm leading-5 text-text-muted">{description}</p>

      {/* Location */}
      {locationAddress && (
        <div className="mb-5 flex items-start gap-2 rounded-lg bg-page p-3">
          <MapPin size={16} className="mt-0.5 shrink-0 text-text-muted" />
          <div>
            {locationName && (
              <p className="text-[13px] font-semibold uppercase leading-[18px] tracking-wide text-text">
                Your current location
              </p>
            )}
            <p className="text-[13px] leading-[18px] text-text-muted">{locationAddress}</p>
          </div>
        </div>
      )}

      <Button variant="primary" fullWidth onClick={onContinue}>
        Continue
      </Button>
    </div>
  )
}
