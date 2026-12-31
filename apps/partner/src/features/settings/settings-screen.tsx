import { useState } from 'react'
import { Box, Stack, Tabs, Text } from '@servd/ui'
import type { TabItem } from '@servd/ui'
import { ProfileTab } from './parts/profile-tab'
import { PayoutsTab } from './parts/payouts-tab'
import { SecurityTab } from './parts/security-tab'

type SettingsTab = 'profile' | 'payouts' | 'security'

const TABS: TabItem[] = [
  { id: 'profile', label: 'Profile' },
  { id: 'payouts', label: 'Payouts' },
  { id: 'security', label: 'Security' },
]

/**
 * Partner · Settings.
 *
 * @route /settings
 *
 * Three tabs (Figma 6238:19036 / 6238:19267 / 6239:20072): Profile (logo + partner details + account),
 * Payouts (accounts + payout settings), Security (PIN, 2FA, login alerts, devices, close account).
 * Zero Tailwind — composed from @servd/ui.
 */
export function SettingsScreen() {
  const [tab, setTab] = useState<SettingsTab>('profile')

  return (
    <Stack gap={6}>
      <div>
        <Text as="h1" size="display" weight="medium">
          Settings
        </Text>
        <Box style={{ height: 12 }} />
        <Text tone="text-muted">Manage your profile, payouts and security.</Text>
      </div>

      <Tabs tabs={TABS} value={tab} onChange={(id) => setTab(id as SettingsTab)} label="Settings sections" />

      {tab === 'profile' && <ProfileTab />}
      {tab === 'payouts' && <PayoutsTab />}
      {tab === 'security' && <SecurityTab />}
    </Stack>
  )
}
