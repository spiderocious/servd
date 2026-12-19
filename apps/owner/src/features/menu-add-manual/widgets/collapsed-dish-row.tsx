import { Box, Row, Stack, Text } from '@servd/ui'
import { ChevronDown, GripVertical, Camera } from '@icons'
import type { DishDraft } from '../types/draft'
import { dishSummary } from '../types/draft'

/**
 * A collapsed dish in the editor list (Figma 2216:18628, the "Jollof rice" row): drag handle, photo
 * placeholder, name + one-line summary, and an Edit affordance that expands it. Whole row is the
 * expand button.
 */
export function CollapsedDishRow({ dish, onEdit }: { dish: DishDraft; onEdit: () => void }) {
  return (
    <Box
      as="button"
      border="border"
      radius="card"
      bg="panel"
      onClick={onEdit}
      style={{ width: '100%', textAlign: 'left', cursor: 'pointer', paddingInline: 20, paddingBlock: 16 }}
    >
      <Row gap={4} align="center">
        <Box color="text-disabled" style={{ display: 'flex', flexShrink: 0 }}>
          <GripVertical size={18} />
        </Box>
        <Box
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 48,
            height: 48,
            flexShrink: 0,
            borderRadius: 10,
            background: 'var(--color-page)',
            color: 'var(--color-text-muted)',
          }}
        >
          <Camera size={18} />
        </Box>
        <Stack gap={1} style={{ minWidth: 0, flex: 1 }}>
          <Text size="body-lg" weight="medium" truncate>
            {dish.name || 'Untitled item'}
          </Text>
          <Text size="body-sm" tone="text-muted" truncate>
            {dishSummary(dish)}
          </Text>
        </Stack>
        <Row gap={2} align="center" style={{ flexShrink: 0 }}>
          <Text size="sm" weight="medium" tone="text-link">
            Edit
          </Text>
          <Box color="text-muted" style={{ display: 'flex' }}>
            <ChevronDown size={18} />
          </Box>
        </Row>
      </Row>
    </Box>
  )
}
