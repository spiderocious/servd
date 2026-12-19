import { Box, Stack, Text } from '@servd/ui'

/**
 * A "Best / Lowest selling item" card on the dashboard (Figma 173:6867): a muted caption, the dish
 * name as a large heading, and a sales sub-line. App-local — only the dashboard shows these.
 */
export function SellerCard({
  caption,
  name,
  sub,
}: {
  caption: string
  name: string
  sub: string
}) {
  return (
    <Box border="border" radius="card" bg="panel" style={{ flex: 1, paddingInline: 24, paddingBlock: 20 }}>
      <Stack gap={3}>
        <Text size="sm" tone="text-muted">
          {caption}
        </Text>
        <Text size="2xl" weight="medium" truncate>
          {name}
        </Text>
        <Text size="body-sm" tone="text-muted">
          {sub}
        </Text>
      </Stack>
    </Box>
  )
}
