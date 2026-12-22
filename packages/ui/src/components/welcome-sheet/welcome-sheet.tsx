import { Storefront } from '../../icons'
import { WelcomeIllustration } from './welcome-illustration'

export interface WelcomeSheetProps {
  restaurantName: string
  description?: string
  /** The branch's street address, e.g. "38 Falomo Road, Apapa, Warri". The location row hides when empty. */
  address?: string
  onContinue: () => void
}

/**
 * WelcomeSheet — the guest "Welcome to {restaurant}" card shown after a QR scan (Figma 1:4533): the
 * animated bowl illustration, display-face title, intro, "Your current location" with the branch address,
 * and a brand Continue. A 450px centred card over a blurred scrim on tablet/desktop; a bottom sheet on
 * phone. Presentational — the app decides when it is shown and remembers that it was.
 */
export function WelcomeSheet({
  restaurantName,
  description = 'You can check out menu, add what you want to eat and checkout all from here',
  address,
  onContinue,
}: Readonly<WelcomeSheetProps>) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-overlay backdrop-blur-[4px] md:items-center md:p-4">
      <div
        role="dialog"
        aria-label={`Welcome to ${restaurantName}`}
        className="flex max-h-[85dvh] w-full flex-col overflow-y-auto md:max-h-full rounded-t-3xl bg-panel shadow-[0_72px_128px_#0000000f,0_32px_56px_#0000000a,0_16px_30px_#0000000a,0_9px_16px_#00000008,0_4px_8px_#00000005,0_2px_4px_#00000005,0_0_0_1px_#0505050a] md:w-[450px] md:rounded-3xl"
      >
        <WelcomeIllustration />

        <div className="flex flex-col px-4 pb-2 pt-4">
          <h2 className="font-display text-base leading-[21px] text-text">Welcome to {restaurantName}</h2>
          <p className="text-sm leading-5 text-text-muted">{description}</p>
        </div>

        {address ? (
          <div className="flex items-center gap-3 px-4 pb-4 pt-2">
            <div className="flex items-center gap-3 py-2">
              <Storefront size={16} className="shrink-0 text-text-muted" />
              <div className="flex min-w-0 flex-col gap-1 text-sm">
                <p className="font-display leading-4 text-text">Your current location</p>
                <p className="leading-5 text-text-muted">{address}</p>
              </div>
            </div>
          </div>
        ) : null}

        <div className="p-4">
          <button
            type="button"
            onClick={onContinue}
            className="flex h-10 w-full cursor-pointer items-center justify-center rounded-pill bg-brand px-4 text-sm font-medium tracking-[-0.09px] text-text-on-dark transition-colors hover:bg-brand-hover"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  )
}
