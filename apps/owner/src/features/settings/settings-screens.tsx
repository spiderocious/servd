import { useBreakpoint } from '@servd/ui'
import { SettingsLayout } from './widgets/settings-layout'
import { SettingsMenuScreen } from './widgets/settings-menu-screen'
import { SETTINGS_SECTIONS, type SettingsSectionLink } from './widgets/settings-sections'
import { ProfileTab } from './tabs/profile-tab'
import { PreferencesTab } from './tabs/preferences-tab'
import { TaxesTab } from './tabs/taxes-tab'
import { BillingTab } from './tabs/billing-tab'
import { PayoutsTab } from './tabs/payouts-tab'
import { StaffTab } from './tabs/staff-tab'
import { RolesTab } from './tabs/roles-tab'
import { SecurityTab } from './tabs/security-tab'
import { AuditTab } from './tabs/audit-tab'

/** The section descriptors by label, so each screen can hand its own to `SettingsLayout`. */
const SECTION: Record<string, SettingsSectionLink> = Object.fromEntries(
  SETTINGS_SECTIONS.map((s): [string, SettingsSectionLink] => [s.label, s]),
)

const PROFILE = SECTION['Profile']!
const PREFERENCES = SECTION['Preferences']!
const TAXES = SECTION['Taxes']!
const BILLING = SECTION['Billing']!
const PAYOUTS = SECTION['Payouts']!
const STAFF = SECTION['Staff']!
const ROLES = SECTION['Roles & Permissions']!
const SECURITY = SECTION['Security']!
const AUDIT = SECTION['Audit log']!

/**
 * Each settings tab is routed to its own path; the shared layout renders the chrome + tab bar (desktop)
 * or a back button + section heading (below 1024px), and the tab body below.
 *
 * The settings **index** (`/owner/settings`) is special: on desktop it is the Profile tab, but below
 * 1024px it shows the stacked section menu instead (note-2 #14), from which Profile is reached at its
 * own `/owner/settings/profile` path (`SettingsProfileDetailScreen`).
 */
export const SettingsProfileScreen = () => {
  const isDesktop = useBreakpoint() === 'lg'
  if (!isDesktop) return <SettingsMenuScreen />
  return (
    <SettingsLayout section={PROFILE}>
      <ProfileTab />
    </SettingsLayout>
  )
}
export const SettingsProfileDetailScreen = () => (
  <SettingsLayout section={PROFILE}>
    <ProfileTab />
  </SettingsLayout>
)
export const SettingsPreferencesScreen = () => (
  <SettingsLayout section={PREFERENCES}>
    <PreferencesTab />
  </SettingsLayout>
)
export const SettingsTaxesScreen = () => (
  <SettingsLayout section={TAXES}>
    <TaxesTab />
  </SettingsLayout>
)
export const SettingsBillingScreen = () => (
  <SettingsLayout section={BILLING}>
    <BillingTab />
  </SettingsLayout>
)
export const SettingsPayoutsScreen = () => (
  <SettingsLayout section={PAYOUTS}>
    <PayoutsTab />
  </SettingsLayout>
)
export const SettingsStaffScreen = () => (
  <SettingsLayout section={STAFF}>
    <StaffTab />
  </SettingsLayout>
)
export const SettingsRolesScreen = () => (
  <SettingsLayout section={ROLES}>
    <RolesTab />
  </SettingsLayout>
)
export const SettingsSecurityScreen = () => (
  <SettingsLayout section={SECURITY}>
    <SecurityTab />
  </SettingsLayout>
)
export const SettingsAuditScreen = () => (
  <SettingsLayout section={AUDIT}>
    <AuditTab />
  </SettingsLayout>
)
