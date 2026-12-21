import { Box, Checkbox, Divider, Row, Stack, Text } from '@servd/ui'
import { Clock } from '@icons'
import { ROUTES, scheduleLabel } from '@servd/core'
import type { TableMenuGroup } from '../api/use-tables'

/** "When it shows": the shared schedule wording, "All day" for an always-on group, " · Off" when unpublished. */
export function groupWhen(g: TableMenuGroup): string {
  const base = scheduleLabel(g.schedule)
  return `${base === 'Always shown' ? 'All day' : base}${g.live ? '' : ' · Off'}`
}

export interface MenuGroupChecklistProps {
  groups: TableMenuGroup[]
  selectedIds: string[]
  onChange: (ids: string[]) => void
}

/** The menu groups a table can show, as a bordered checklist: name + when it shows, ticked = shown on this
 * table. "Manage groups" opens the menu page in a new tab so an in-progress form isn't lost. */
export function MenuGroupChecklist({ groups, selectedIds, onChange }: Readonly<MenuGroupChecklistProps>) {
  const toggle = (id: string) => onChange(selectedIds.includes(id) ? selectedIds.filter((x) => x !== id) : [...selectedIds, id])
  return (
    <Stack gap={2}>
      <Row justify="between" align="center">
        <Text size="sm" weight="medium">
          Menu groups on this table
        </Text>
        <a href={ROUTES.OWNER.MENU.absPath} target="_blank" rel="noreferrer">
          <Text as="span" size="body-sm" weight="semibold" tone="text-link">
            Manage groups
          </Text>
        </a>
      </Row>
      <Box border="border" style={{ borderRadius: 12, overflow: 'hidden' }}>
        {groups.length === 0 ? (
          <Box px={4} py={3}>
            <Text size="body-sm" tone="text-muted">
              No menu groups yet. Guests see your full menu until you add some.
            </Text>
          </Box>
        ) : (
          groups.map((g, i) => (
            <div key={g.id}>
              {i > 0 ? <Divider /> : null}
              <Box px={4} py={3}>
                <Checkbox
                  checked={selectedIds.includes(g.id)}
                  onChange={() => toggle(g.id)}
                  label={
                    <Stack gap={1}>
                      <Text as="span" size="sm" weight="medium">
                        {g.name}
                      </Text>
                      <Row gap={1} align="center">
                        <Clock size={12} aria-hidden="true" />
                        <Text as="span" size="xs" tone="text-muted">
                          {groupWhen(g)}
                        </Text>
                      </Row>
                    </Stack>
                  }
                />
              </Box>
            </div>
          ))
        )}
      </Box>
      <Text size="xs" tone="text-muted">
        ↳  Guests see each group as a tab while it is on. Where times overlap, they see both.
      </Text>
    </Stack>
  )
}
