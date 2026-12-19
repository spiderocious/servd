import { Box, Button, Center, Stack, Text } from '@servd/ui'
import { Plus, Utensils } from '@icons'

/**
 * Empty state for the Menus list — shown when the owner has no menu groups yet. Ported from
 * `EmptyState` (`owner-menu-screen.tsx:171`). Token-only border + layout; the brand-tinted icon badge
 * uses inline `style` for the soft brand fill (not a token).
 */
export function MenusEmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <Box border="border" radius="drawer" px={12} py={16} bg="panel">
      <Center>
        <Stack gap={4} align="center">
          <Center style={{ width: 72, height: 72, borderRadius: 20, backgroundColor: 'var(--color-brand-muted)' }}>
            <Utensils size={32} />
          </Center>
          <Text size="xl" weight="semibold" align="center">
            You don&rsquo;t have a menu yet
          </Text>
          <Box maxW="md">
            <Text tone="text-muted" align="center">
              Create your first menu, like Lunch, Dinner or Drinks. Then add dishes by typing them in.
            </Text>
          </Box>
          <Button variant="primary" leftIcon={<Plus size={16} />} onClick={onAdd}>
            Add menu
          </Button>
        </Stack>
      </Center>
    </Box>
  )
}
