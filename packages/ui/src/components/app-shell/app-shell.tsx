import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@servd/core'
import { useBreakpoint } from '../../primitives/layout/responsive/responsive'

/**
 * Lets the nav content an app supplies in `primaryNav` know when AppShell is rendering it in a
 * **collapsed (icon-only) rail** — the `sidebar` kind's `md` (tablet) state. The app's nav reads this
 * with `useAppShellNav()` and renders its items icon-only (e.g. `<NavItem collapsed>`), hiding labels,
 * sub-navs and the restaurant switcher's text. Defaults to not-collapsed, so nav supplied outside a
 * shell (or in the full-sidebar / drawer states) renders normally with no change.
 */
export interface AppShellNavState {
  /** True only in the `sidebar` kind's `md` icon-rail; false in full sidebar, drawer, and other kinds. */
  collapsed: boolean
}

const AppShellNavContext = createContext<AppShellNavState>({ collapsed: false })

/** Read whether AppShell is rendering `primaryNav` as a collapsed icon rail (see `AppShellNavState`). */
export function useAppShellNav(): AppShellNavState {
  return useContext(AppShellNavContext)
}

/**
 * The three structural shapes of the Servd app shells, from the extraction (`owner-shell.md`,
 * `kitchen-app.md`, `waiter-app.md`). One primitive expresses all three via the `nav` discriminator;
 * an app never hand-rolls a shell or a nav breakpoint.
 *
 * - `sidebar` — owner console: a left sidebar nav + top bar. The sidebar **collapses to a drawer** on
 *   narrow viewports (AppShell owns this switch).
 * - `tabs` — kitchen: a top tab-switch in the header, no sidebar (tablet/kiosk-first). `headerExtra`
 *   carries the glanceable header stats.
 * - `bottom-bar` — waiter: a **bottom tab bar on phone, a left rail on tablet+** (AppShell owns this
 *   switch). Phone-first.
 */
export type AppShellNav =
  | { kind: 'sidebar' }
  | { kind: 'tabs' }
  | { kind: 'bottom-bar' }

export interface AppShellProps {
  /** Which shell shape to render. */
  nav: AppShellNav
  /**
   * The primary navigation content the app supplies — a list of nav items / a `NavItem` column, a
   * `Tabs` bar, a `WaiterTabBar`, etc. AppShell places it per `nav.kind` (left sidebar / drawer, in the
   * header, or bottom-bar/rail) and owns the responsive switch; the app does not position it.
   */
  primaryNav: ReactNode
  /** The top bar content (brand/search/account/actions). Optional for shapes that don't use one. */
  header?: ReactNode
  /**
   * Extra header content aligned to the trailing edge — e.g. the kitchen header stats, owner top-bar
   * actions. Rendered in the header row after `header`.
   */
  headerExtra?: ReactNode
  /** The page content. */
  content: ReactNode
  /** Optional footer, pinned below the content column. */
  footer?: ReactNode
  /**
   * For `sidebar`: controlled open state of the drawer on narrow viewports. Omit to let AppShell manage
   * it internally (uncontrolled). On wide viewports the sidebar is always shown and this is ignored.
   */
  sidebarOpen?: boolean
  onSidebarOpenChange?: (open: boolean) => void
  className?: string
}

/**
 * AppShell — the one composable shell primitive for the owner/kitchen/waiter consoles (RFC #6 §2.1). It
 * lays out `header` / `primaryNav` / `content` (+ optional `footer`) per the `nav` shape and **owns every
 * nav responsive switch**: `sidebar ↔ drawer` and `bottomNav ↔ rail`. A consuming app supplies slot
 * content and picks `nav.kind`; it never reaches into the chrome or writes a nav breakpoint. This
 * parallels `DataTable` owning the `row ↔ card` switch.
 */
export function AppShell({
  nav,
  primaryNav,
  header,
  headerExtra,
  content,
  footer,
  sidebarOpen,
  onSidebarOpenChange,
  className,
}: Readonly<AppShellProps>) {
  const bp = useBreakpoint()
  const isMobile = bp === 'base'
  // Tablet (`md`, 768–1023): the `sidebar` kind collapses to an icon-only rail between the phone drawer
  // and the full desktop sidebar.
  const isTablet = bp === 'md'

  switch (nav.kind) {
    case 'sidebar':
      return (
        <SidebarShell
          primaryNav={primaryNav}
          header={header}
          headerExtra={headerExtra}
          content={content}
          footer={footer}
          isMobile={isMobile}
          isTablet={isTablet}
          sidebarOpen={sidebarOpen}
          onSidebarOpenChange={onSidebarOpenChange}
          className={className}
        />
      )
    case 'tabs':
      return (
        <TabsShell
          primaryNav={primaryNav}
          header={header}
          headerExtra={headerExtra}
          content={content}
          footer={footer}
          className={className}
        />
      )
    case 'bottom-bar':
      return (
        <BottomBarShell
          primaryNav={primaryNav}
          header={header}
          headerExtra={headerExtra}
          content={content}
          footer={footer}
          isMobile={isMobile}
          className={className}
        />
      )
    default: {
      // Exhaustiveness guard — a new nav kind must be handled above.
      const _never: never = nav
      return _never
    }
  }
}

const headerRow = 'flex shrink-0 items-center gap-[12px] border-b border-border bg-panel px-[16px] py-[12px]'
const contentCol = 'flex min-h-0 flex-1 flex-col overflow-auto'

// The owner top bar sits *inside* the floating content panel (Figma 170:6680): a 64px-tall row,
// 16px left / 20px right padding, no bottom border — the page below owns its own top padding.
const panelHeaderRow = 'flex h-[64px] shrink-0 items-center gap-[16px] bg-panel pl-[16px] pr-[20px]'

/** owner/admin: top bar + a nav that is a drawer on phone, an icon rail on tablet, a full sidebar on desktop. */
function SidebarShell({
  primaryNav,
  header,
  headerExtra,
  content,
  footer,
  isMobile,
  isTablet,
  sidebarOpen,
  onSidebarOpenChange,
  className,
}: Readonly<
  Pick<AppShellProps, 'primaryNav' | 'header' | 'headerExtra' | 'content' | 'footer' | 'sidebarOpen' | 'onSidebarOpenChange' | 'className'> & {
    isMobile: boolean
    isTablet: boolean
  }
>) {
  const [internalOpen, setInternalOpen] = useState(false)
  const open = sidebarOpen ?? internalOpen
  const setOpen = useCallback(
    (v: boolean) => {
      onSidebarOpenChange?.(v)
      if (sidebarOpen === undefined) setInternalOpen(v)
    },
    [onSidebarOpenChange, sidebarOpen],
  )

  // Collapse the drawer when the viewport grows past mobile, so a drawer left open on a phone doesn't
  // linger as the window widens into the always-visible sidebar.
  useEffect(() => {
    if (!isMobile && open) setOpen(false)
  }, [isMobile, open, setOpen])

  // The side nav lives *on the page canvas* (Figma 208:56623): 240px wide at desktop, the page tone (no
  // panel fill, no right border), with 12px side / 12px top / 16px bottom padding. On **tablet** it is a
  // 64px **icon-only rail** (same canvas tone, items centered via the collapsed nav affordance). On
  // **mobile** it becomes a drawer that floats above a scrim, so it gets the panel fill + shadow there.
  // The drawer always shows the full (labelled) nav regardless of the tablet rail.
  const collapsed = isTablet && !isMobile
  const sidebar = (
    <aside
      className={cn(
        'flex shrink-0 flex-col gap-[4px] pt-[12px] pb-[16px]',
        collapsed ? 'w-[64px] items-stretch px-[10px]' : 'w-[240px] px-[12px]',
        isMobile ? 'fixed inset-y-0 left-0 z-[60] bg-panel shadow-modal' : 'bg-page',
      )}
      aria-label="Primary"
    >
      <AppShellNavContext.Provider value={{ collapsed }}>{primaryNav}</AppShellNavContext.Provider>
    </aside>
  )

  return (
    <div className={cn('flex h-dvh overflow-hidden bg-page text-text', className)}>
      {/* Desktop: full sidebar in flow. Tablet: icon rail in flow. Mobile: drawer behind a scrim. */}
      {!isMobile && sidebar}
      {isMobile && open && (
        <>
          <button
            type="button"
            aria-label="Close navigation"
            className="fixed inset-0 z-[55] bg-overlay"
            onClick={() => setOpen(false)}
          />
          {sidebar}
        </>
      )}

      {/* Content area: a gutter around the floating white panel (Figma 208:56624 — pr/py 12, no pl;
          the left gap is the sidebar's own right padding). */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden py-[12px] pr-[12px]">
        <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-[12px] bg-panel">
          {(header || headerExtra || isMobile) && (
            <header className={panelHeaderRow}>
              {isMobile && (
                <button
                  type="button"
                  aria-label="Open navigation"
                  aria-expanded={open}
                  onClick={() => setOpen(true)}
                  className="shrink-0 rounded-[8px] p-[6px] text-text-muted hover:bg-page"
                >
                  <MenuGlyph />
                </button>
              )}
              <div className="flex min-w-0 flex-1 items-center gap-[12px]">{header}</div>
              {headerExtra && <div className="flex shrink-0 items-center gap-[12px]">{headerExtra}</div>}
            </header>
          )}
          <main className={contentCol}>{content}</main>
          {footer && <div className="shrink-0">{footer}</div>}
        </div>
      </div>
    </div>
  )
}

/** kitchen: top tab-switch in header + header stats; no sidebar. */
function TabsShell({
  primaryNav,
  header,
  headerExtra,
  content,
  footer,
  className,
}: Readonly<Pick<AppShellProps, 'primaryNav' | 'header' | 'headerExtra' | 'content' | 'footer' | 'className'>>) {
  return (
    <div className={cn('flex h-dvh flex-col overflow-hidden bg-page text-text', className)}>
      <header className={headerRow}>
        {header && <div className="flex shrink-0 items-center gap-[12px]">{header}</div>}
        <div className="flex min-w-0 flex-1 items-center">{primaryNav}</div>
        {headerExtra && <div className="flex shrink-0 items-center gap-[24px]">{headerExtra}</div>}
      </header>
      <main className={contentCol}>{content}</main>
      {footer && <div className="shrink-0">{footer}</div>}
    </div>
  )
}

/** waiter: header + bottom tab bar (phone) ↔ left rail (tablet+). */
function BottomBarShell({
  primaryNav,
  header,
  headerExtra,
  content,
  footer,
  isMobile,
  className,
}: Readonly<
  Pick<AppShellProps, 'primaryNav' | 'header' | 'headerExtra' | 'content' | 'footer' | 'className'> & { isMobile: boolean }
>) {
  return (
    <div className={cn('flex h-dvh overflow-hidden bg-page text-text', className)}>
      {/* Tablet+: the nav is a left rail. */}
      {!isMobile && (
        <nav className="flex w-[84px] shrink-0 flex-col items-stretch border-r border-border bg-panel" aria-label="Primary">
          {primaryNav}
        </nav>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        {(header || headerExtra) && (
          <header className={cn(headerRow, 'sticky top-0 z-[50]')}>
            <div className="flex min-w-0 flex-1 items-center gap-[12px]">{header}</div>
            {headerExtra && <div className="flex shrink-0 items-center gap-[12px]">{headerExtra}</div>}
          </header>
        )}
        <main
          className={cn(
            contentCol,
            // Leave room for the bottom bar + the phone safe-area inset.
            isMobile && 'pb-[calc(84px+env(safe-area-inset-bottom))]',
          )}
        >
          {content}
        </main>
        {footer && <div className="shrink-0">{footer}</div>}
      </div>
      {/* Phone: the nav is a fixed bottom bar. */}
      {isMobile && (
        <nav
          className="fixed inset-x-0 bottom-0 z-[50] border-t border-border bg-panel pb-[env(safe-area-inset-bottom)]"
          aria-label="Primary"
        >
          {primaryNav}
        </nav>
      )}
    </div>
  )
}

/** Inline hamburger glyph (3 bars) — avoids importing an icon for this one piece of chrome. */
function MenuGlyph() {
  return (
    <span aria-hidden="true" className="flex h-[18px] w-[18px] flex-col justify-center gap-[3px]">
      <span className="h-[2px] w-full rounded-full bg-current" />
      <span className="h-[2px] w-full rounded-full bg-current" />
      <span className="h-[2px] w-full rounded-full bg-current" />
    </span>
  )
}
