import { useMemo, useState } from 'react'
import { Badge, DataTable, ErrorState, Flex, Input, QueryState, Select, Stack, Text } from '@servd/ui'
import type { DataTableColumn } from '@servd/ui'
import { Search } from '@icons'
import { useAudit } from './api/use-audit'
import type { AuditQuery } from './api/use-audit'
import type { AuditView } from '../../api/types'
import { DetailsPeek } from '../../widgets/details-peek'

/**
 * Admin · Audit log.
 *
 * @figma-screen Admin · Audit log (no Figma design — built in the owner visual language)
 * @figma-status no-design
 * @route /admin/audit
 *
 * A filterable DataTable of platform operator actions. The backend serves a LIMITED list (not
 * paginated — `?limit=`), optionally filtered by `action` and `businessId`. The `details` JSON blob
 * renders compactly (DetailsPeek, expandable). Gated on `admin:dashboards`.
 */
const ACTIONS = [
  'business.suspend',
  'business.reactivate',
  'money.refund',
  'money.payout_retry',
  'config.set',
  'provider.switch',
  'operator.create',
  'operator.update',
] as const

export function AuditScreen() {
  const [action, setAction] = useState('')
  const [businessId, setBusinessId] = useState('')

  const query: AuditQuery = { action, businessId, limit: 50 }
  const auditQ = useAudit(query)

  const columns: DataTableColumn<AuditView>[] = useMemo(
    () => [
      {
        key: 'at',
        header: 'When',
        width: '160px',
        cardTitle: true,
        cell: (a) => (
          <Text size="body-sm" tone="text-muted">
            {formatWhen(a.at)}
          </Text>
        ),
      },
      {
        key: 'action',
        header: 'Action',
        cell: (a) => <Badge variant="default">{a.action}</Badge>,
      },
      {
        key: 'actor',
        header: 'Actor',
        cell: (a) => (
          <Stack gap={1}>
            <Text size="body-sm" truncate>
              {a.actorId}
            </Text>
            <Text size="body-sm" tone="text-muted">
              {a.actorRole}
            </Text>
          </Stack>
        ),
      },
      {
        key: 'business',
        header: 'Business',
        cell: (a) => (
          <Text size="body-sm" tone={a.businessId ? 'text' : 'text-muted'}>
            {a.businessId ?? '—'}
          </Text>
        ),
      },
      {
        key: 'details',
        header: 'Details',
        cell: (a) => <DetailsPeek details={a.details} />,
      },
    ],
    [],
  )

  return (
    <Stack gap={6}>
      <Text as="h1" size="display" weight="medium">
        Audit log
      </Text>

      <Flex direction="row" gap={4} align="center" wrap>
        <div style={{ minWidth: 200 }}>
          <Select
            placeholder="All actions"
            value={action}
            onChange={(e) => setAction(e.target.value)}
            aria-label="Filter by action"
          >
            <option value="">All actions</option>
            {ACTIONS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </Select>
        </div>
        <div style={{ flex: 1, minWidth: 220, maxWidth: 320 }}>
          <Input
            type="search"
            placeholder="Filter by business ID…"
            value={businessId}
            leftElement={<Search size={16} />}
            onChange={(e) => setBusinessId(e.target.value)}
          />
        </div>
      </Flex>

      <QueryState
        query={auditQ}
        skeleton={<DataTable label="Audit log" columns={columns} rows={[]} rowKey={(a) => a.id} loading />}
        error={(_err, retry) => (
          <ErrorState title="Couldn't load the audit log" message="Try again in a moment." onRetry={retry} />
        )}
      >
        {(data) => (
          <DataTable
            label="Audit log"
            columns={columns}
            rows={data}
            rowKey={(a) => a.id}
            emptyState={
              <Stack gap={2} align="center">
                <Text weight="medium">No audit events</Text>
                <Text size="body-sm" tone="text-muted">
                  Nothing matches these filters.
                </Text>
              </Stack>
            }
          />
        )}
      </QueryState>
    </Stack>
  )
}

function formatWhen(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleString('en-NG', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}
