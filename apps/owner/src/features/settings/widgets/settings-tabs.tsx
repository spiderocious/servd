import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Tabs } from '@servd/ui'
import { useHeld } from '@servd/cosmos'
import { visibleSections } from './settings-sections'

const R = ROUTES.OWNER

/** Route-driven sub-nav across the settings tabs (desktop only). Billing/Roles/Staff deep screens
 * keep their parent tab highlighted via `startsWith`; Profile is matched exactly (its path is a
 * prefix of every other, and its own `settings/profile` path falls through to the default). */
export function SettingsTabs() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const path = pathname.replace(/\/$/, '')
  const SETTINGS_SECTIONS = visibleSections(useHeld())

  const active =
    [...SETTINGS_SECTIONS]
      .reverse()
      .find((l) => (l.exact ? path === l.tabId : path.startsWith(l.tabId)))?.tabId ??
    R.SETTINGS.absPath

  return (
    <Tabs
      label="Settings sections"
      tabs={SETTINGS_SECTIONS.map((l) => ({ id: l.tabId, label: l.label }))}
      value={active}
      onChange={(id) => navigate(id)}
    />
  )
}
