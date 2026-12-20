import { Grid, Skeleton, Stack, StatCard, Text } from '@servd/ui'

/**
 * Loading shape for the ops dashboard: the 4 headline KPI tiles (StatCard's own `loading` shell) over
 * the two chart panels (label + a chart-height Skeleton each). Matches the real layout so the page
 * doesn't jump when data arrives — the resilient-UI sprint's per-screen skeleton pass.
 */
export function DashboardSkeleton() {
  return (
    <Stack gap={8}>
      <Grid cols={{ base: 1, md: 2, lg: 4 }} gap={4}>
        <StatCard loading label="" value="" />
        <StatCard loading label="" value="" />
        <StatCard loading label="" value="" />
        <StatCard loading label="" value="" />
      </Grid>
      <Grid cols={{ base: 1, lg: 2 }} gap={6}>
        <Stack gap={5}>
          <Text size="body-lg" tone="text-muted">
            Businesses by status
          </Text>
          <Skeleton height={240} />
        </Stack>
        <Stack gap={5}>
          <Text size="body-lg" tone="text-muted">
            Subscription health
          </Text>
          <Skeleton height={240} />
        </Stack>
      </Grid>
    </Stack>
  )
}
