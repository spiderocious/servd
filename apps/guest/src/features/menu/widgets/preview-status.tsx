import { Badge, Box, Row, Text } from '@servd/ui'
import { scheduleLabel } from '@servd/core'
import type { PreviewMenuView } from '../../../data/types'

const COPY: Record<PreviewMenuView['status'], { badge: string; variant: 'positive' | 'warning' | 'default' }> = {
  live: { badge: 'Live now', variant: 'positive' },
  off_schedule: { badge: 'Outside schedule', variant: 'warning' },
  draft: { badge: 'Draft', variant: 'default' },
}

function explain(menu: PreviewMenuView): string {
  switch (menu.status) {
    case 'live':
      return 'Guests can see this menu right now.'
    case 'off_schedule':
      return `Live, but guests can’t see it right now — it only shows ${scheduleLabel(menu.schedule)}.`
    case 'draft':
      return 'Not published yet — guests can’t see this menu.'
  }
}

/**
 * The preview's status strip under the header: the menu's schedule-aware state as a badge + one plain
 * sentence, then the standing reminder that this is a read-only preview (no ordering).
 */
export function PreviewStatus({ menu }: Readonly<{ menu: PreviewMenuView }>) {
  const { badge, variant } = COPY[menu.status]
  return (
    <Box bg="page" px={4} py={3} border="border" style={{ borderWidth: 0, borderBottomWidth: 1 }}>
      <Row gap={3} align="center" style={{ flexWrap: 'wrap', maxWidth: 1200, marginInline: 'auto' }}>
        <Badge variant={variant}>{badge}</Badge>
        <Text size="body-sm" style={{ flex: 1, minWidth: 220 }}>
          {explain(menu)}{' '}
          <Text as="span" size="body-sm" tone="text-muted">
            This is a preview — you can’t order from it.
          </Text>
        </Text>
      </Row>
    </Box>
  )
}
