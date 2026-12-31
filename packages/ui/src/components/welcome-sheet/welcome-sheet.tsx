import { MapPin } from '../../icons'
import heroLight from './welcome-hero-light.svg?url'
import heroDark from './welcome-hero-dark.svg?url'

export interface WelcomeSheetProps {
  restaurantName: string
  description?: string
  /** Where the guest is sitting, e.g. "Table 12". Leads the location box. */
  tableName?: string
  /** The branch's street address, e.g. "38 Falomo Road, Apapa, Warri". */
  address?: string
  onContinue: () => void
}

/**
 * WelcomeSheet — the guest "Welcome to {restaurant}" card shown after a QR scan (Figma "Customer updates":
 * 6244:107304 light, 6244:109286 dark): the peppersoup hero illustration, a two-line display title, intro,
 * a "You're at {table}" location box with the branch address, and a "See the menu" button.
 * A 450px centred card over a blurred scrim on tablet/desktop; a bottom sheet on phone (hero scales with
 * the sheet's width). Colours come from the card-scoped `welcome-*` palette in theme.css (the dark card
 * has its own palette). Presentational — the app decides when it is shown and remembers that it was.
 */
export function WelcomeSheet({
  restaurantName,
  description = 'Browse, order and pay from your table.',
  tableName,
  address,
  onContinue,
}: Readonly<WelcomeSheetProps>) {
  const heading = tableName ? `You’re at ${tableName}` : address
  const detail = tableName ? address : undefined

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-welcome-scrim backdrop-blur-sm md:items-center md:p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Welcome to ${restaurantName}`}
        className="flex max-h-[90dvh] w-full flex-col overflow-y-auto rounded-t-3xl bg-welcome-card md:max-h-full md:w-[450px] md:rounded-3xl"
      >
        {/* Same art in both themes, recoloured — only the active theme's file is fetched (lazy + hidden). */}
        <img src={heroLight} alt="" width={450} height={280} decoding="async" loading="lazy" className="block aspect-[450/280] w-full shrink-0 dark:hidden" />
        <img src={heroDark} alt="" width={450} height={280} decoding="async" loading="lazy" className="hidden aspect-[450/280] w-full shrink-0 dark:block" />

        <div className="flex flex-col px-5 pt-4 pb-[max(1.75rem,env(safe-area-inset-bottom))] md:px-7">
          <h2 className="font-display text-[36px] leading-[34px] text-welcome-title md:text-[42px] md:leading-10">
            <span className="block">Welcome to</span>
            <span className="block">{restaurantName}</span>
          </h2>
          <p className="mt-3 text-base leading-5 text-welcome-body">{description}</p>

          {heading ? (
            <div className="mt-5 flex items-center gap-3.5 rounded-2xl bg-welcome-box p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-welcome-pin-bg text-welcome-pin">
                <MapPin size={20} aria-hidden />
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <p className="text-base font-bold leading-5 text-welcome-title">{heading}</p>
                {detail ? <p className="text-sm leading-[17px] text-welcome-body">{detail}</p> : null}
              </div>
            </div>
          ) : null}

          <button
            type="button"
            onClick={onContinue}
            className="mt-5 flex h-14 w-full shrink-0 cursor-pointer items-center justify-center rounded-pill bg-welcome-cta px-4 text-base font-bold text-welcome-cta-fg transition-colors hover:bg-welcome-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-welcome-cta"
          >
            See the menu
          </button>
        </div>
      </div>
    </div>
  )
}
