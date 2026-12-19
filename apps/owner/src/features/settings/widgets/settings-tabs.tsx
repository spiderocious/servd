import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Tabs } from '@servd/ui'

const R = ROUTES.OWNER

interface SettingsLink {
  id: string
  label: string
  exact?: boolean
}

/** The eight settings tabs. Order matters for the `startsWith` active match (longest-first reverse). */
const LINKS: SettingsLink[] = [
  { id: R.SETTINGS.absPath, label: 'Profile', exact: true },
  { id: R.SETTINGS_PREFERENCES.absPath, label: 'Preferences' },
  { id: R.SETTINGS_TAXES.absPath, label: 'Taxes' },
  { id: R.SETTINGS_BILLING.absPath, label: 'Billing' },
  { id: R.SETTINGS_STAFF.absPath, label: 'Staff' },
  { id: R.SETTINGS_ROLES.absPath, label: 'Roles & Permissions' },
  { id: R.SETTINGS_SECURITY.absPath, label: 'Security' },
  { id: R.SETTINGS_AUDIT.absPath, label: 'Audit log' },
]

/** Route-driven sub-nav across the settings tabs. Billing/Roles/Staff deep screens keep their parent
 * tab highlighted via `startsWith`; Profile is matched exactly (its path is a prefix of every other). */
export function SettingsTabs() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const path = pathname.replace(/\/$/, '')

  const active =
    [...LINKS]
      .reverse()
      .find((l) => (l.exact ? path === l.id : path.startsWith(l.id)))?.id ?? R.SETTINGS.absPath

  return (
    <Tabs
      label="Settings sections"
      tabs={LINKS.map((l) => ({ id: l.id, label: l.label }))}
      value={active}
      onChange={(id) => navigate(id)}
    />
  )
}
