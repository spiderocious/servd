import { SettingsLayout } from './widgets/settings-layout'
import { ProfileTab } from './tabs/profile-tab'
import { PreferencesTab } from './tabs/preferences-tab'
import { TaxesTab } from './tabs/taxes-tab'
import { BillingTab } from './tabs/billing-tab'
import { StaffTab } from './tabs/staff-tab'
import { RolesTab } from './tabs/roles-tab'
import { SecurityTab } from './tabs/security-tab'
import { AuditTab } from './tabs/audit-tab'

/** Each settings tab is routed to its own path; the shared layout renders the chrome + tab bar, and
 * the tab body below. */
export const SettingsProfileScreen = () => (
  <SettingsLayout>
    <ProfileTab />
  </SettingsLayout>
)
export const SettingsPreferencesScreen = () => (
  <SettingsLayout>
    <PreferencesTab />
  </SettingsLayout>
)
export const SettingsTaxesScreen = () => (
  <SettingsLayout>
    <TaxesTab />
  </SettingsLayout>
)
export const SettingsBillingScreen = () => (
  <SettingsLayout>
    <BillingTab />
  </SettingsLayout>
)
export const SettingsStaffScreen = () => (
  <SettingsLayout>
    <StaffTab />
  </SettingsLayout>
)
export const SettingsRolesScreen = () => (
  <SettingsLayout>
    <RolesTab />
  </SettingsLayout>
)
export const SettingsSecurityScreen = () => (
  <SettingsLayout>
    <SecurityTab />
  </SettingsLayout>
)
export const SettingsAuditScreen = () => (
  <SettingsLayout>
    <AuditTab />
  </SettingsLayout>
)
