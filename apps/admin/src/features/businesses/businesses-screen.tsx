import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import {
  Badge,
  DataTable,
  ErrorState,
  Flex,
  Input,
  Pagination,
  QueryState,
  Row,
  SegmentedControl,
  Spacer,
  Stack,
  Text,
} from '@servd/ui'
import type { DataTableColumn } from '@servd/ui'
import { Search } from '@icons'
import { useBusinesses } from './api/use-businesses'
import type { BusinessesQuery } from './api/use-businesses'
import type { BusinessRow } from '../../api/types'
import { BusinessStatusBadge, SubscriptionBadge } from './widgets/status-badges'

/**
 * Admin · Businesses (list).
 *
 * @figma-screen Admin · Businesses list (no Figma design — built in the owner visual language)
 * @figma-status no-design
 * @route /admin/businesses
 *
 * The platform restaurant console: a searchable, status-filtered, paginated DataTable. A row click
 * opens the business detail. Reuses the owner app's DataTable + Pagination + SegmentedControl idioms.
 */
const STATUS_OPTIONS = [
  { value: '', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'suspended', label: 'Suspended' },
] as const

export function BusinessesScreen() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [size, setSize] = useState(10)

  const query: BusinessesQuery = { search, status, page, size }
  const businessesQ = useBusinesses(query)

  const columns: DataTableColumn<BusinessRow>[] = useMemo(
    () => [
      {
        key: 'name',
        header: 'Business',
        cardTitle: true,
        cell: (r) => (
          <Stack>
            <Text weight="medium" truncate>
              {r.name}
            </Text>
            <Text size="body-sm" tone="text-muted">
              /{r.slug}
            </Text>
          </Stack>
        ),
      },
      { key: 'status', header: 'Status', cell: (r) => <BusinessStatusBadge status={r.status} /> },
      {
        key: 'plan',
        header: 'Plan',
        cell: (r) => (r.planName ? <Badge variant="default">{r.planName}</Badge> : <Text tone="text-muted">—</Text>),
      },
      {
        key: 'subscription',
        header: 'Subscription',
        cell: (r) => <SubscriptionBadge status={r.subscriptionStatus} />,
      },
      {
        key: 'created',
        header: 'Created',
        align: 'end',
        cell: (r) => (
          <Text size="body-sm" tone="text-muted">
            {formatDate(r.createdAt)}
          </Text>
        ),
      },
    ],
    [],
  )

  return (
    <Stack gap={6}>
      <Row gap={4} align="center">
        <Text as="h1" size="display" weight="medium">
          Businesses
        </Text>
        <Spacer grow />
      </Row>

      <Flex direction="row" gap={4} align="center" wrap>
        <div style={{ flex: 1, minWidth: 220, maxWidth: 360 }}>
          <Input
            type="search"
            placeholder="Search by name or slug…"
            value={search}
            leftElement={<Search size={16} />}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
          />
        </div>
        <SegmentedControl
          options={STATUS_OPTIONS.map((o) => ({ value: o.value, label: o.label }))}
          value={status}
          onChange={(v) => {
            setStatus(v)
            setPage(1)
          }}
          label="Filter by status"
        />
      </Flex>

      <QueryState
        query={businessesQ}
        skeleton={<DataTable label="Businesses" columns={columns} rows={[]} rowKey={(r) => r.id} loading />}
        error={(_err, retry) => (
          <ErrorState
            title="Couldn't load businesses"
            message="Try again in a moment."
            onRetry={retry}
          />
        )}
      >
        {(data) => {
          const pages = Math.max(1, Math.ceil(data.total / size))
          return (
            <DataTable
              label="Businesses"
              columns={columns}
              rows={data.items}
              rowKey={(r) => r.id}
              onRowClick={(r) => navigate(ROUTES.ADMIN.BUSINESS_DETAIL.absPath.replace(':id', r.id))}
              emptyState={
                <Stack gap={2} align="center">
                  <Text weight="medium">No businesses match</Text>
                  <Text size="body-sm" tone="text-muted">
                    Try a different search or status filter.
                  </Text>
                </Stack>
              }
              pagination={
                data.total > 0 ? (
                  <Pagination
                    page={data.page}
                    pages={pages}
                    total={data.total}
                    noun={['business', 'businesses']}
                    onPage={setPage}
                    rows={size}
                    onRows={(r) => {
                      setSize(r)
                      setPage(1)
                    }}
                  />
                ) : undefined
              }
            />
          )
        }}
      </QueryState>
    </Stack>
  )
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })
}
