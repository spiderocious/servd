import { Badge, Box, Button, DropdownButton, Flex, Row, Spacer, Stack, Text, useBreakpoint } from '@servd/ui'
import type { MenuItem } from '@servd/ui'
import { Clock, Eye, Settings, Plus } from '@icons'
import type { MenuGroup } from '../types/menu'
import { MetaPill } from '../widgets/meta-pill'

interface ScheduleWindow {
  days?: number[]
  start?: string
  end?: string
}

const DAY_ABBR = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function clockLabel(hhmm: string): string {
  const [h = '0', m = '00'] = hhmm.split(':')
  const hour = Number(h)
  const suffix = hour >= 12 ? 'pm' : 'am'
  const h12 = hour % 12 === 0 ? 12 : hour % 12
  return m === '00' ? `${h12}${suffix}` : `${h12}:${m}${suffix}`
}

function daysLabel(days: number[]): string {
  const sorted = [...new Set(days)].sort((a, b) => a - b)
  if (sorted.length === 7) return 'Every day'
  const isRun = sorted.every((d, i) => i === 0 || d === (sorted[i - 1] ?? d) + 1)
  if (isRun && sorted.length > 2) {
    return `${DAY_ABBR[sorted[0] ?? 0]} to ${DAY_ABBR[sorted[sorted.length - 1] ?? 0]}`
  }
  if (sorted.length === 2) return `${DAY_ABBR[sorted[0] ?? 0]} and ${DAY_ABBR[sorted[1] ?? 0]}`
  return sorted.map((d) => DAY_ABBR[d] ?? '').join(', ')
}

/** Human schedule for the meta pill. Empty schedule → "Always shown". */
function scheduleLabel(schedule: string): string {
  let parsed: ScheduleWindow[] = []
  try {
    const raw = JSON.parse(schedule || '[]')
    if (Array.isArray(raw)) parsed = raw as ScheduleWindow[]
  } catch {
    return 'Always shown'
  }
  if (parsed.length === 0) return 'Always shown'
  const w = parsed[0]
  if (!w) return 'Always shown'
  const days = Array.isArray(w.days) && w.days.length > 0 ? daysLabel(w.days) : 'Every day'
  const window = w.start && w.end ? ` · ${clockLabel(w.start)} to ${clockLabel(w.end)}` : ''
  return `${days}${window}`
}

/**
 * The menu-group page header: breadcrumb → title + live badge → schedule meta pill, with trailing
 * actions (Preview as guest, Settings, and the Add-dishes dropdown). Ported from the header block of
 * `owner-menu-group-screen.tsx:1346`. The 44px display title → `Text size="display"`.
 */
export function GroupHeader({
  group,
  onBreadcrumb,
  onPreview,
  onSettings,
  onTypeIn,
  onSnap,
}: {
  group: MenuGroup
  onBreadcrumb: () => void
  onPreview: () => void
  onSettings: () => void
  onTypeIn: () => void
  onSnap: () => void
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
        <Text as="h1" size="display" weight="medium">
          {group.name}
        </Text>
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
      <Button variant="secondary" size="sm" onClick={onSettings}>
        <Row gap={2} align="center">
          <Settings size={16} />
          <Text as="span" size="sm">Settings</Text>
        </Row>
      </Button>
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
