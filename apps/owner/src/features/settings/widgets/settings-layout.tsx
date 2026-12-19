import type { ReactNode } from 'react'
import { Stack } from '@servd/ui'
import { SettingsPage } from './settings-chrome'
import { SettingsTabs } from './settings-tabs'

/** Shared layout for every settings tab: the page chrome (title + subtitle) and the route-driven
 * tab bar, with the active tab's body below. */
export function SettingsLayout({ children }: { children: ReactNode }) {
  return (
    <SettingsPage>
      <Stack gap={5}>
        <SettingsTabs />
        {children}
      </Stack>
    </SettingsPage>
  )
}
