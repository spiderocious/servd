// @figma-part "Header" (owner.menu-group)
import { Badge, Box, Button, DropdownButton, Flex, Row, Spacer, Stack, Text, useBreakpoint } from '@servd/ui'
import type { MenuItem } from '@servd/ui'
import { Clock, Eye, Plus } from '@icons'
import { scheduleLabel } from '@servd/core'
import type { MenuGroup } from '../types/menu'
import { MetaPill } from '../widgets/meta-pill'
import { EditableGroupTitle } from './editable-group-title'

/**
 * The menu-group page header: breadcrumb → title + live badge → schedule meta pill, with trailing
 * actions (Preview as guest, Settings, and the Add-dishes dropdown). Ported from the header block of
 * `owner-menu-group-screen.tsx:1346`. The 44px display title → `Text size="display"`.
 */
export function GroupHeader({
  group,
  onBreadcrumb,
  onPreview,
  onTypeIn,
  onSnap,
  onRename,
  renaming = false,
}: {
  group: MenuGroup
  onBreadcrumb: () => void
  onPreview: () => void
  onTypeIn: () => void
  onSnap: () => void
  onRename?: (next: string) => void
  renaming?: boolean
}) {
  const addItems: MenuItem[] = [
    { label: 'Type dishes in', onSelect: onTypeIn },
    { label: 'AI Snap a menu photo', onSelect: onSnap },
  ]
  const isPhone = useBreakpoint() === 'base'

  const titleBlock = (
    <Stack gap={2}>
      <Row gap={2} align="center">
        <Button variant="ghost" size="sm" onClick={onBreadcrumb}>
          Menus
        </Button>
        <Text as="span" tone="text-muted" aria-hidden="true">
          ›
        </Text>
        <Text as="span" size="sm" weight="medium">
          {group.name}
        </Text>
      </Row>
      <Row gap={3} align="center">
        {onRename ? (
          <EditableGroupTitle name={group.name} saving={renaming} onRename={onRename} />
        ) : (
          <Text as="h1" size="display" weight="medium">
            {group.name}
          </Text>
        )}
        <Badge variant={group.live ? 'positive' : 'default'}>{group.live ? 'Live' : 'Not live'}</Badge>
      </Row>
      <Box>
        <MetaPill icon={<Clock size={14} />}>{scheduleLabel(group.schedule)}</MetaPill>
      </Box>
    </Stack>
  )

  const actions = (
    <>
      <Button variant="secondary" size="sm" onClick={onPreview}>
        <Row gap={2} align="center">
          <Eye size={16} />
          <Text as="span" size="sm">Preview as guest</Text>
        </Row>
      </Button>
      {/* A-15: the Settings button is hidden until menu settings exist (no dead buttons). */}
      <DropdownButton variant="primary" leftIcon={<Plus size={16} />} items={addItems} menuLabel="Add dishes">
        Add dishes
      </DropdownButton>
    </>
  )

  // On phone the three actions can't share the title's row, so the title block stacks above a
  // wrapping row of actions. Desktop/tablet keep the title ‖ actions split.
  if (isPhone) {
    return (
      <Stack gap={4}>
        {titleBlock}
        <Flex direction="row" gap={2} align="center" wrap>
          {actions}
        </Flex>
      </Stack>
    )
  }

  return (
    <Row gap={4} align="start" justify="between">
      {titleBlock}
      <Spacer grow />
      <Row gap={2} align="center">
        {actions}
      </Row>
    </Row>
  )
}
