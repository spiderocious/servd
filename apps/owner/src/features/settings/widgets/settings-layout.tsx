import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Button, Row, Stack, useBreakpoint } from '@servd/ui'
import { ArrowLeft } from '@icons'
import { SettingsPage } from './settings-chrome'
import { SettingsTabs } from './settings-tabs'
import type { SettingsSectionLink } from './settings-sections'

/**
 * Shared layout for every settings tab. On desktop (`lg`, ≥1024px) it is the page chrome (the
 * "Settings" title + subtitle) with the route-driven tab bar above the active tab's body. Below
 * 1024px (note-2 #14) the tab bar is replaced by a drill-down pattern: the section opens as its own
 * screen titled by the section name, with a back button returning to the section menu
 * (`SettingsMenuScreen` at the settings index). `section` identifies the active tab for that heading.
 */
export function SettingsLayout({
  section,
  children,
}: {
  section: SettingsSectionLink
  children: ReactNode
}) {
  const navigate = useNavigate()
  const isDesktop = useBreakpoint() === 'lg'

  if (isDesktop) {
    return (
      <SettingsPage>
        <Stack gap={5}>
          <SettingsTabs />
          {children}
        </Stack>
      </SettingsPage>
    )
  }

  // Below 1024px: a single section's detail, reached from the stacked menu. The back button returns
  // to that menu (the settings index), and the heading is the section's own name.
  return (
    <SettingsPage
      title={section.label}
      subtitle={null}
      above={
        <Row>
          <Button
            variant="ghost"
            leftIcon={<ArrowLeft size={16} />}
            onClick={() => navigate(ROUTES.OWNER.SETTINGS.absPath)}
          >
            Settings
          </Button>
        </Row>
      }
    >
      {children}
    </SettingsPage>
  )
}
