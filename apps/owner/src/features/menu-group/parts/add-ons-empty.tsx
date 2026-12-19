import { Box, Button, Center, Stack, Text } from '@servd/ui'
import { Plus } from '@icons'

/**
 * The "Add-ons" tab empty state. Add-on sets (variations / sides) have no backend CRUD route yet
 * (flagged in FIGMA-PASS-2.md), so this tab renders a neutral, action-first empty state rather than
 * the old self-referential "the backend has no way…" banner (the apologetic anti-pattern Figma never
 * shows). The primary action is wired to the dish editor where variations/add-ons are composed.
 */
export function AddOnsEmpty({ onCreate }: { onCreate?: () => void }) {
  return (
    <Box border="border" radius="card" px={6} py={12}>
      <Center>
        <Stack gap={3} align="center">
          <Text size="lg" weight="medium" align="center">
            No add-ons yet
          </Text>
          <Box maxW="md">
            <Text tone="text-muted" align="center">
              Add-ons let guests customise a dish — sizes, proteins, extras. Create one on a dish and
              it shows up here.
            </Text>
          </Box>
          {onCreate ? (
            <Button variant="secondary" leftIcon={<Plus size={16} />} onClick={onCreate}>
              Add dishes
            </Button>
          ) : null}
        </Stack>
      </Center>
    </Box>
  )
}
