import { useNavigate } from 'react-router-dom'
import { Box, ListRow, Stack, Text } from '@servd/ui'
import { useHeld } from '@servd/cosmos'
import { visibleSections } from './settings-sections'

/**
 * The settings **section menu** shown below 1024px in place of the tab bar (note-2 #14). It mirrors
 * the owner "More" screen's grouped-list pattern: the page title + subtitle, then a single bordered
 * card of rows — one per settings section, each a muted leading glyph, a label, a description and a
 * chevron. Tapping a row opens that section's own screen (which carries a back button here). On
 * desktop (`lg`) this is never rendered; the tab layout is shown instead.
 */
export function SettingsMenuScreen() {
  const navigate = useNavigate()
  const sections = visibleSections(useHeld())
  return (
    <Stack gap={5}>
      <Stack gap={3}>
        <Text as="h1" size="2xl" weight="medium">
          Settings
        </Text>
        <Text size="body-lg" tone="text-muted">
          Manage your restaurant, team, billing and security.
        </Text>
      </Stack>

      <Box border="border" radius="card" bg="panel" style={{ overflow: 'hidden' }}>
        {sections.map((section) => (
          <ListRow
            key={section.id}
            leading={
              <Box as="span" color="text-muted" style={{ display: 'inline-flex' }}>
                {section.icon}
              </Box>
            }
            title={section.label}
            subtitle={section.subtitle}
            onClick={() => navigate(section.id)}
          />
        ))}
      </Box>
    </Stack>
  )
}
