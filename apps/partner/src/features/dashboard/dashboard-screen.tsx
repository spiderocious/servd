import { useMemo } from 'react'
import { formatMoneyWhole } from '@servd/core'
import {
  Box,
  Button,
  DataTable,
  EmptyState,
  Grid,
  QueryState,
  Row,
  Spacer,
  Stack,
  StatCard,
  Text,
  useToast,
} from '@servd/ui'
import type { DataTableColumn } from '@servd/ui'
import { Copy, Store } from '@icons'
import { usePartnerAuth } from '../../app/partner-auth'
import { useDashboard } from './api/use-dashboard'
import type { RestaurantRow } from '../../api/types'

/**
 * Partner · Referrals dashboard.
 *
 * @route /
 *
 * Tiles (Available / Earned this month / Lifetime), the referral link, and the "Your restaurants"
 * table with its empty state. Sprint 019 F2 (Figma 6244:102345 / 6237:17352).
 */
export function DashboardScreen() {
  const { partner, signOut } = usePartnerAuth()
  const { toast } = useToast()
  const query = useDashboard()

  const columns = useMemo<DataTableColumn<RestaurantRow>[]>(
    () => [
      { key: 'name', header: 'Restaurant', cardTitle: true, cell: (r) => <Text weight="medium">{r.name}</Text> },
      {
        key: 'joined',
        header: 'Joined',
        cell: (r) => (
          <Text tone="text-muted">
            {new Date(r.joinedAt).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}
          </Text>
        ),
      },
    ],
    [],
  )

  const copyLink = (link: string) => {
    void navigator.clipboard?.writeText(link)
    toast('Referral link copied', 'info')
  }

  return (
    <Box style={{ padding: 'clamp(24px, 4vw, 64px)', maxWidth: 1040, marginInline: 'auto' }}>
      <Stack gap={6}>
        <Row align="center">
          <Stack gap={1}>
            <Text as="h1" size="heading" weight="bold">
              {partner?.name ? `Hi, ${partner.name}` : 'Your dashboard'}
            </Text>
            <Text tone="text-muted">Earn 20% of Servd’s service fee for one year on every restaurant you bring.</Text>
          </Stack>
          <Spacer grow />
          <Button variant="ghost" onClick={signOut}>
            Log out
          </Button>
        </Row>

        <QueryState
          query={query}
          skeleton={
            <Grid cols={3} gap={4}>
              <StatCard loading label="" value="" />
              <StatCard loading label="" value="" />
              <StatCard loading label="" value="" />
            </Grid>
          }
        >
          {(data) => (
            <Stack gap={6}>
              <Grid cols={3} gap={4}>
                <StatCard label="Available" value={formatMoneyWhole(data.available)} />
                <StatCard label="Earned this month" value={formatMoneyWhole(data.earnedThisMonth)} />
                <StatCard label="Lifetime" value={formatMoneyWhole(data.lifetime)} />
              </Grid>

              <Box style={{ padding: 20 }} radius="card" border="border">
                <Stack gap={2}>
                  <Text size="xs" tone="text-muted">
                    YOUR REFERRAL LINK
                  </Text>
                  <Row gap={2} align="center">
                    <Box style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
                      <Text truncate>{data.referralLink || '—'}</Text>
                    </Box>
                    <Button
                      variant="secondary"
                      leftIcon={<Copy size={16} />}
                      onClick={() => copyLink(data.referralLink)}
                      disabled={!data.referralLink}
                    >
                      Copy
                    </Button>
                  </Row>
                </Stack>
              </Box>

              <Stack gap={2}>
                <Text size="lg" weight="semibold">
                  Your restaurants ({data.restaurantCount})
                </Text>
                {data.restaurants.length === 0 ? (
                  <EmptyState
                    icon={<Store size={20} />}
                    title="No restaurants yet"
                    message="Share your referral link. When a restaurant signs up through it, they show up here and you start earning."
                  />
                ) : (
                  <DataTable<RestaurantRow> columns={columns} rows={data.restaurants} rowKey={(r) => r.id} />
                )}
              </Stack>
            </Stack>
          )}
        </QueryState>
      </Stack>
    </Box>
  )
}
