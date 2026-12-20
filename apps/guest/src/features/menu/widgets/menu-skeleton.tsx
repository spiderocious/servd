import { Box, Grid, Row, Skeleton, Stack } from '@servd/ui'

/**
 * Loading shape for the guest storefront: the sticky header (name + a row of category pills) over a
 * grid of item-card placeholders — so a guest scanning a QR sees the menu's shape forming, not a bare
 * spinner on a blank page. Matches the real layout (popular + one category, 2-up on mobile / 3-up on
 * desktop) so nothing jumps when the menu arrives.
 */
export function MenuSkeleton() {
  return (
    <Box bg="panel" style={{ minHeight: '100dvh' }}>
      <Box
        bg="panel"
        px={4}
        py={3}
        border="border"
        style={{ borderWidth: 0, borderBottomWidth: 1 }}
      >
        <Skeleton height={28} width="55%" />
        <Box style={{ marginTop: 12 }}>
          <Row gap={2}>
            {[72, 88, 64, 80].map((w, i) => (
              <Skeleton key={i} height={32} width={w} style={{ borderRadius: 999 }} />
            ))}
          </Row>
        </Box>
      </Box>

      <Box px={4} py={4} style={{ maxWidth: 1200, marginInline: 'auto' }}>
        <Stack gap={8}>
          {[0, 1].map((section) => (
            <Stack key={section} gap={3}>
              <Skeleton height={22} width="35%" />
              <Grid cols={{ base: 2, md: 3, lg: 4 }} gap={4}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} height={180} />
                ))}
              </Grid>
            </Stack>
          ))}
        </Stack>
      </Box>
    </Box>
  )
}
