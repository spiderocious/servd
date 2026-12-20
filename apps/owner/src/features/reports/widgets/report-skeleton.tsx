import { Box, Grid, Skeleton, Stack, useBreakpoint } from '@servd/ui'

/**
 * Shape-matched loading state for a report body — the KPI stat grid plus a chart/table block. Mirrors
 * the summary screen's grid (phone: single column of tiles; tablet/desktop: a multi-column grid) so
 * the page doesn't jump when the data lands. Pure `Skeleton` + layout primitives, no Tailwind.
 */
export function ReportSkeleton() {
  const isPhone = useBreakpoint() === 'base'

  const tile = <Skeleton height={120} width="100%" rounded="md" />

  return (
    <Stack gap={6}>
      {isPhone ? (
        <Stack gap={3}>
          {tile}
          {tile}
          {tile}
          {tile}
        </Stack>
      ) : (
        <Grid cols={{ base: 1, md: 2, lg: 3 }} gap={3}>
          {tile}
          {tile}
          {tile}
          {tile}
        </Grid>
      )}
      <Box style={{ height: 248 }}>
        <Skeleton height="100%" width="100%" rounded="md" />
      </Box>
    </Stack>
  )
}
