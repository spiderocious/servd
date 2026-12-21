import { Box, Button, Row, Stack, Text } from '@servd/ui'
import { TableLabelTile } from './table-badges'

export interface TableSummaryCardProps {
  /** The short tag on the tile ("T8"). */
  tag: string
  name: string
  /** "Terrace · 4 seats · Lekki Phase 1". */
  meta: string
  /** Shown as a link on the right; omitted when nothing can be edited. */
  onEdit?: () => void
}

/** The recap of the table being created: tag tile, name, where it is, and an Edit link back to step 1. */
export function TableSummaryCard({ tag, name, meta, onEdit }: Readonly<TableSummaryCardProps>) {
  return (
    <Box bg="page" style={{ borderRadius: 12, padding: '12px 14px' }}>
      <Row gap={3} align="center">
        <TableLabelTile label={tag} size={32} />
        <Stack gap={1} style={{ flex: 1, minWidth: 0 }}>
          <Text size="sm" weight="semibold" truncate>
            {name}
          </Text>
          <Text size="xs" tone="text-muted" truncate>
            {meta}
          </Text>
        </Stack>
        {onEdit ? (
          <Button variant="ghost" size="sm" onClick={onEdit}>
            Edit
          </Button>
        ) : null}
      </Row>
    </Box>
  )
}
