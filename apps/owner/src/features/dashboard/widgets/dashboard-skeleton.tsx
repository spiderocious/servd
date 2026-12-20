import { Box, Grid, Row, Skeleton, Spacer, StatCard, Stack, useBreakpoint } from '@servd/ui'

/**
 * Shape-matched loading state for the dashboard's summary region — the three KPI tiles plus the
 * sales-chart block. Mirrors the real layout's phone/desktop split (full-width Gross tile + 2-up on
 * phone; 3-across on tablet/desktop) so the page doesn't jump when the data arrives. The stat tiles
 * use `<StatCard loading/>` (the shared component owns its own skeleton geometry); only the layout
 * arrangement + the chart/seller shapes are composed locally. No Tailwind.
 */
export function DashboardSkeleton() {
  const isPhone = useBreakpoint() === 'base'

  const tile = <StatCard loading label="" value="" style={{ width: '100%' }} />

  const stats = isPhone ? (
    <Stack gap={4}>
      {tile}
      <Grid cols={2} gap={4}>
        {tile}
        {tile}
      </Grid>
    </Stack>
  ) : (
    <Grid cols={3} gap={4}>
      {tile}
      {tile}
      {tile}
    </Grid>
  )

  return (
    <Stack gap={8}>
      {stats}
      <Stack gap={5}>
        <Row align="center">
          <Skeleton height={20} width={180} />
          <Spacer grow />
          <Skeleton height={16} width={120} />
        </Row>
        <Box style={{ height: 256 }}>
          <Skeleton height="100%" width="100%" rounded="md" />
        </Box>
      </Stack>
      <Grid cols={{ base: 1, md: 2 }} gap={4}>
        <Skeleton height={96} width="100%" rounded="md" />
        <Skeleton height={96} width="100%" rounded="md" />
      </Grid>
    </Stack>
  )
}
