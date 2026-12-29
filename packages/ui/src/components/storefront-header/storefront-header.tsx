import { useState } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@servd/core'
import { Clock, MapPin, Search, ServiceBell, ShoppingCart, SunMoon, X } from '../../icons'

export interface StorefrontHeaderProps {
  name: string
  /** Brand mark; falls back to the name's initials. */
  logoUrl?: string | null
  /** Branch area, e.g. "Bodija, Ibadan". Hidden when empty. */
  location?: string
  /** e.g. "Open until 11:45 PM". Hidden when empty (no hours data ⇒ no line). */
  hours?: string
  /** The scanned table's chip label, e.g. "Table 2". Hidden when empty. */
  tableLabel?: string
  search: string
  onSearchChange: (value: string) => void
  /** Items in the basket. */
  cartCount: number
  /** Cart pill text override (e.g. "Order in progress"); default is the count. */
  cartLabel?: string
  onCart: () => void
  onCallWaiter: () => void
  /** Reflects an active waiter call on the Call-waiter pill ("Finding a waiter…"). */
  callLabel?: string
  onThemeToggle: () => void
  themeOpen?: boolean
  /** The appearance popover (desktop) rendered under the theme button; the sheet is mounted by the app. */
  themePanel?: ReactNode
  className?: string
}

const pill = 'inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-pill px-4 text-sm font-medium leading-5'

function Monogram({ name, logoUrl, size }: { name: string; logoUrl?: string | null; size: 56 | 41 }) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('')
  return (
    <span
      className="flex shrink-0 items-center justify-center overflow-hidden rounded-full border-[1.5px] border-border bg-panel shadow-[0_2px_4px_-1px_#0505050a,0_6px_20px_-6px_#1414141c,0_0_0_1px_#0505050a]"
      style={{ width: size, height: size }}
    >
      {logoUrl ? (
        <img src={logoUrl} alt={`${name} logo`} className="size-full object-cover" />
      ) : (
        <span className="font-display text-lg text-brand">{initials}</span>
      )}
    </span>
  )
}

/**
 * StorefrontHeader — the guest storefront's top bar (Figma 2036:3477 desktop · 2036:790 phone). Desktop:
 * brand block (logo, name, location, hours) on the left; search, theme toggle, "Call waiter", the table chip
 * and the cart pill on the right. Phone: logo on the left; theme, search and cart (with a count badge) as
 * icons on the right, search opening to a full-width field. One DOM per breakpoint via CSS (`md:`), no flash.
 * Everything is controlled — the app owns search text, cart, theme and call state.
 */
export function StorefrontHeader({
  name,
  logoUrl,
  location,
  hours,
  tableLabel,
  search,
  onSearchChange,
  cartCount,
  cartLabel,
  onCart,
  onCallWaiter,
  callLabel,
  onThemeToggle,
  themeOpen = false,
  themePanel,
  className,
}: Readonly<StorefrontHeaderProps>) {
  const [phoneSearch, setPhoneSearch] = useState(false)
  const iconBtn = 'relative flex size-[30px] shrink-0 cursor-pointer items-center justify-center rounded-full text-brand'

  return (
    <header className={cn('border-b-[0.5px] border-border bg-panel', className)}>
      {/* ── Desktop / tablet ── */}
      <div className="mx-auto hidden w-full max-w-[1200px] items-end justify-between gap-4 px-6 pb-[30px] pt-[22px] md:flex xl:px-0">
        <div className="flex min-w-0 flex-[2_1_0%] items-center gap-4">
          <Monogram name={name} logoUrl={logoUrl} size={56} />
          <div className="flex min-w-0 flex-col justify-center gap-1">
            <h1 className="truncate font-display text-2xl leading-8 tracking-[-0.02em] text-text">{name}</h1>
            {location || hours ? (
              <p className="flex items-center gap-2 text-sm leading-4 text-text-muted">
                {location ? (
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} aria-hidden="true" />
                    {location}
                  </span>
                ) : null}
                {location && hours ? <span aria-hidden="true">·</span> : null}
                {hours ? (
                  <span className="inline-flex items-center gap-1 underline">
                    <Clock size={12} aria-hidden="true" />
                    {hours}
                  </span>
                ) : null}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex min-w-0 flex-[3_1_0%] items-end gap-2">
          <label className={cn(pill, 'min-w-0 flex-1 cursor-text justify-between bg-page py-1 text-text-muted')}>
            <input
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search products"
              aria-label="Search products"
              className="min-w-0 flex-1 bg-transparent text-text outline-none placeholder:text-text-muted"
            />
            <Search size={16} aria-hidden="true" />
          </label>

          <div className="relative shrink-0">
            <button
              type="button"
              onClick={onThemeToggle}
              aria-label="Appearance"
              aria-expanded={themeOpen}
              className="flex size-10 cursor-pointer items-center justify-center rounded-[20px] bg-nav-item-active text-text"
            >
              <SunMoon size={18} />
            </button>
            {themePanel}
          </div>

          <button
            type="button"
            onClick={onCallWaiter}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-pill border border-border bg-panel pl-3.5 pr-4 text-[13px] font-medium leading-[18px] text-text"
          >
            <ServiceBell size={16} aria-hidden="true" />
            {callLabel ?? 'Call waiter'}
          </button>

          {tableLabel ? <span className={cn(pill, 'bg-page py-1 text-text')}>{tableLabel}</span> : null}

          <button type="button" onClick={onCart} aria-label="Basket" className={cn(pill, 'cursor-pointer bg-brand py-1 text-text-on-dark')}>
            <ShoppingCart size={16} aria-hidden="true" />
            {cartLabel ?? (cartCount > 0 ? cartCount : null)}
          </button>
        </div>
      </div>

      {/* ── Phone ── */}
      <div className="flex h-[55px] items-center justify-between gap-3 px-3 md:hidden">
        {phoneSearch ? (
          <>
            <label className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-pill bg-page px-3 text-text-muted">
              <Search size={16} aria-hidden="true" />
              <input
                autoFocus
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search products"
                aria-label="Search products"
                className="min-w-0 flex-1 bg-transparent text-sm text-text outline-none placeholder:text-text-muted"
              />
            </label>
            <button
              type="button"
              aria-label="Close search"
              onClick={() => {
                onSearchChange('')
                setPhoneSearch(false)
              }}
              className={iconBtn}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </>
        ) : (
          <>
            <Monogram name={name} logoUrl={logoUrl} size={41} />
            <div className="flex items-center gap-3">
              <button type="button" onClick={onThemeToggle} aria-label="Appearance" aria-expanded={themeOpen} className={iconBtn}>
                <SunMoon size={20} />
              </button>
              <button type="button" onClick={() => setPhoneSearch(true)} aria-label="Search" className={iconBtn}>
                <Search size={20} aria-hidden="true" />
              </button>
              <button type="button" onClick={onCart} aria-label="Basket" className={iconBtn}>
                <ShoppingCart size={20} aria-hidden="true" />
                {cartCount > 0 ? (
                  <span className="absolute -right-0.5 -top-0.5 flex size-3.5 items-center justify-center rounded-full bg-w-badge text-[9px] font-semibold leading-none text-text-on-dark">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                ) : null}
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  )
}
