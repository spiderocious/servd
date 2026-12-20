import { useState } from 'react'
import type { ReactNode } from 'react'
import { AppShell, useAppShellNav } from './app-shell'
import { NavItem } from '../nav-item/nav-item'
import { Home, BowlLine, Clock, Bell, UtensilsCrossed } from '@icons'
import type { StoryModule } from '../../_preview/story-types'

const page = (
  <div className="p-[24px]">
    <h2 className="text-lg font-semibold text-text">Page content</h2>
    <p className="mt-[8px] text-sm text-text-muted">
      Resize the window to see the sidebar nav switch: drawer (&lt;768) → icon rail (768–1023) → full
      sidebar (≥1024).
    </p>
  </div>
)

/** The owner nav — reads `useAppShellNav()` so it renders icon-only in AppShell's tablet (md) rail. */
function OwnerNav({ active, onSelect }: Readonly<{ active: string; onSelect: (id: string) => void }>) {
  const { collapsed } = useAppShellNav()
  const item = (id: string, label: string, icon: ReactNode) => (
    <NavItem
      icon={icon}
      label={label}
      collapsed={collapsed}
      state={active === id ? 'active' : 'default'}
      onClick={() => onSelect(id)}
    />
  )
  return (
    <>
      {item('home', 'Home', <Home size={20} />)}
      {item('menu', 'Menu', <BowlLine size={20} />)}
      {item('orders', 'Orders', <Clock size={20} />)}
    </>
  )
}

function OwnerSidebar() {
  const [active, setActive] = useState('home')
  return (
    <div className="h-[420px] overflow-hidden rounded-[12px] border border-border">
      <AppShell
        nav={{ kind: 'sidebar' }}
        primaryNav={<OwnerNav active={active} onSelect={setActive} />}
        header={<span className="text-sm font-semibold text-text">Servd — Owner</span>}
        content={page}
      />
    </div>
  )
}

function KitchenTabs() {
  const [tab, setTab] = useState('cooking')
  const tabBtn = (id: string, label: string) => (
    <button
      type="button"
      onClick={() => setTab(id)}
      className={
        tab === id
          ? 'rounded-[8px] bg-panel px-[14px] py-[8px] text-sm font-medium text-brand shadow-sm'
          : 'rounded-[8px] px-[14px] py-[8px] text-sm text-text-muted'
      }
    >
      {label}
    </button>
  )
  return (
    <div className="h-[420px] overflow-hidden rounded-[12px] border border-border">
      <AppShell
        nav={{ kind: 'tabs' }}
        header={<span className="text-sm font-semibold text-text">Kitchen</span>}
        primaryNav={<div className="flex gap-[4px] rounded-[10px] bg-page p-[4px]">{tabBtn('new', 'New')}{tabBtn('cooking', 'Cooking')}{tabBtn('ready', 'Ready')}</div>}
        headerExtra={
          <div className="flex items-center gap-[24px] text-right">
            <div className="flex flex-col"><span className="text-base font-semibold tabular-nums text-text">8m</span><span className="text-[11px] text-text-muted">avg prep</span></div>
            <div className="flex flex-col"><span className="text-base font-semibold tabular-nums text-text">42</span><span className="text-[11px] text-text-muted">served today</span></div>
          </div>
        }
        content={page}
      />
    </div>
  )
}

const waiterTabs = [
  { id: 'tables', label: 'Tables', icon: <UtensilsCrossed size={22} /> },
  { id: 'calls', label: 'Calls', icon: <Bell size={22} />, badge: 3 },
  { id: 'orders', label: 'Orders', icon: <Clock size={22} /> },
]

/**
 * The waiter nav. AppShell owns the `bottom-bar ↔ left-rail` switch: on phone it renders `primaryNav`
 * as a fixed bottom bar (feed it `WaiterTabBar`); on tablet+ it renders `primaryNav` in an 84px vertical
 * rail, which wants a *stacked* column of icon-over-label items (`WaiterTabBar` is horizontal, so it is
 * the phone artifact only). This rail nav mirrors `WaiterTabBar`'s visual vocabulary, laid out vertically.
 */
function WaiterRailNav({ active, onSelect }: Readonly<{ active: string; onSelect: (id: string) => void }>) {
  return (
    <div className="flex flex-1 flex-col items-stretch gap-[4px] p-[8px]">
      {waiterTabs.map((t) => {
        const isActive = t.id === active
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onSelect(t.id)}
            aria-current={isActive ? 'page' : undefined}
            className={
              isActive
                ? 'relative flex flex-col items-center gap-[4px] rounded-[10px] bg-brand-muted px-[6px] py-[10px] text-brand'
                : 'relative flex flex-col items-center gap-[4px] rounded-[10px] px-[6px] py-[10px] text-text-muted hover:bg-page'
            }
          >
            <span className="relative flex items-center justify-center" aria-hidden="true">
              {t.icon}
              {t.badge ? (
                <span className="absolute -top-1.5 -right-2 h-4 min-w-[16px] rounded-pill bg-destructive px-1 text-center text-[10px] font-semibold leading-4 text-white">
                  {t.badge}
                </span>
              ) : null}
            </span>
            <span className={isActive ? 'text-[11px] font-semibold leading-[14px]' : 'text-[11px] leading-[14px]'}>{t.label}</span>
          </button>
        )
      })}
    </div>
  )
}

function WaiterBottomBar() {
  const [tab, setTab] = useState('calls')
  return (
    <div className="relative h-[420px] overflow-hidden rounded-[12px] border border-border">
      <AppShell
        nav={{ kind: 'bottom-bar' }}
        header={<span className="text-sm font-semibold text-text">Waiter — Table section A</span>}
        primaryNav={<WaiterRailNav active={tab} onSelect={setTab} />}
        content={page}
      />
    </div>
  )
}

const story: StoryModule = {
  name: 'AppShell',
  states: [
    { label: 'sidebar (owner/admin) — drawer (<md) · icon rail (md) · full sidebar (lg)', render: () => <OwnerSidebar /> },
    { label: 'tabs (kitchen) — top tab-switch + header stats, no sidebar', render: () => <KitchenTabs /> },
    { label: 'bottom-bar (waiter) — bottom bar on phone, left rail at md+', render: () => <WaiterBottomBar /> },
  ],
}

export default story
