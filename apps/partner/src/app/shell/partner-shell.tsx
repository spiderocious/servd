import { Outlet, useLocation } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { AppShell } from '@servd/ui'
import { ShellNav } from './shell-nav'
import { ShellTopBarHeader, ShellTopBarActions } from './shell-top-bar'

/** Map a pathname to the top-bar title. Longest-prefix match so nested routes inherit their section. */
const TITLES: ReadonlyArray<readonly [string, string]> = [
  [ROUTES.PARTNER.PAYOUTS.absPath, 'Payouts'],
  [ROUTES.PARTNER.SETTINGS.absPath, 'Settings'],
  [ROUTES.PARTNER.REFERRALS.absPath, 'Referrals'],
]

function titleFor(pathname: string): string {
  for (const [prefix, title] of TITLES) {
    if (prefix === '/') {
      if (pathname === '/') return title
      continue
    }
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) return title
  }
  return 'Referrals'
}

/**
 * The partner app shell: `AppShell` in `sidebar` mode, wiring the partner nav into `primaryNav`, the
 * page title into `header`, and the account cluster into `headerExtra`. The routed feature screen
 * renders through `<Outlet/>` into `content`. Mirrors `AdminShell`.
 *
 * CRITICAL (owner/admin lesson): `AppShell`'s content `<main>` has ZERO padding, so the Outlet is
 * wrapped here with the inset container. It FILLS the panel width — no `max-w` + `mx-auto`, which
 * would squash the wide dashboard/table screens.
 */
export function PartnerShell() {
  const { pathname } = useLocation()

  return (
    <AppShell
      nav={{ kind: 'sidebar' }}
      primaryNav={<ShellNav />}
      header={<ShellTopBarHeader title={titleFor(pathname)} />}
      headerExtra={<ShellTopBarActions />}
      content={
        <div className="mx-auto flex w-full max-w-[1092px] flex-col px-[16px] pt-[20px] pb-[32px] md:px-[32px] md:pt-[24px] lg:px-[48px] lg:pt-[48px] lg:pb-[48px]">
          <Outlet />
        </div>
      }
    />
  )
}
