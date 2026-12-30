// @figma-part "Request drawer" (owner.reports-waiter-calls)
import { useMemo, useState } from 'react'
import {
  Badge,
  Box,
  Button,
  Divider,
  Drawer,
  ListRow,
  Row,
  SegmentedControl,
  Spacer,
  Stack,
  Text,
  useBreakpoint,
  useToast,
} from '@servd/ui'
import type { BadgeProps } from '@servd/ui'
import { EmptyState } from '@servd/ui'
import { Bell } from '@icons'
import type { CallEvent, CallRequest, CallStatus } from '../types/reports'

const STATUS: Record<CallStatus, { variant: BadgeProps['variant']; label: string }> = {
  progress: { variant: 'info', label: 'In progress' },
  done: { variant: 'positive', label: 'Done' },
  passed: { variant: 'warning', label: 'Passed on' },
}

const EVENT_COLOR: Record<CallEvent['kind'], string> = {
  brand: 'var(--color-brand)',
  green: 'var(--color-positive)',
  amber: 'var(--color-warning)',
  grey: 'var(--color-text-muted)',
}

function StatusBadge({ status }: Readonly<{ status: CallStatus }>) {
  const s = STATUS[status]
  return <Badge variant={s.variant}>{s.label}</Badge>
}

type Filter = 'all' | 'missed' | 'slow'

/** The all-requests list with filter chips + the request detail drawer. Ports `AllRequests` +
 * `RequestDrawer` (owner-reports-waiter-calls-screen.tsx). */
export function RequestList({ requests }: Readonly<{ requests: CallRequest[] }>) {
  const isPhone = useBreakpoint() === 'base'
  const [filter, setFilter] = useState<Filter>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = requests.find((r) => r.id === selectedId) ?? null

  const rows = useMemo(
    () =>
      requests.filter((r) =>
        filter === 'all' ? true : filter === 'missed' ? r.status === 'passed' : !!r.slow,
      ),
    [requests, filter],
  )

  const counts = {
    all: requests.length,
    missed: requests.filter((r) => r.status === 'passed').length,
    slow: requests.filter((r) => r.slow).length,
  }

  return (
    <Box border="border" radius="card" p={5} bg="panel">
      <Stack gap={3}>
        {/* On phone the title sits above the filter so the 3-segment control gets the full width. */}
        {isPhone ? (
          <Stack gap={3}>
            <Text as="h2" size="lg" weight="semibold">
              All requests
            </Text>
            <SegmentedControl
              label="Filter requests"
              size="sm"
              options={[
                { value: 'all', label: `All ${counts.all}` },
                { value: 'missed', label: `Missed ${counts.missed}` },
                { value: 'slow', label: `Over 2 min ${counts.slow}` },
              ]}
              value={filter}
              onChange={setFilter}
            />
          </Stack>
        ) : (
          <Row gap={3} align="center">
            <Text as="h2" size="lg" weight="semibold">
              All requests
            </Text>
            <Spacer grow />
            <SegmentedControl
              label="Filter requests"
              size="sm"
              options={[
                { value: 'all', label: `All ${counts.all}` },
                { value: 'missed', label: `Missed ${counts.missed}` },
                { value: 'slow', label: `Over 2 min ${counts.slow}` },
              ]}
              value={filter}
              onChange={setFilter}
            />
          </Row>
        )}

        <Stack>
          {rows.map((r, i) => (
            <div key={r.id}>
              {i > 0 ? <Divider /> : null}
              <ListRow
                title={r.table}
                subtitle={`${r.time} · ${r.reason} · ${r.by}`}
                value={
                  <Text tone={r.slow ? 'text-danger' : 'text'} weight="medium">
                    {r.response}
                  </Text>
                }
                status={<StatusBadge status={r.status} />}
                onClick={() => setSelectedId(r.id)}
              />
            </div>
          ))}
          {rows.length === 0 ? (
            <EmptyState
              variant="bare"
              icon={<Bell size={22} />}
              title={requests.length === 0 ? 'No waiter calls yet' : 'Nothing matches this filter'}
              message={
                requests.length === 0
                  ? 'Guest calls in this period will appear here, with who answered and how long it took.'
                  : 'No requests match the filter you picked. Switch back to “All” to see every call.'
              }
              minHeight={160}
            />
          ) : null}
        </Stack>
      </Stack>

      <RequestDrawer request={selected} onClose={() => setSelectedId(null)} />
    </Box>
  )
}

function Line({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <Row gap={4} align="start">
      <Text size="sm" tone="text-muted">
        {label}
      </Text>
      <Spacer grow />
      <Text size="sm">{value}</Text>
    </Row>
  )
}

function RequestDrawer({
  request,
  onClose,
}: Readonly<{ request: CallRequest | null; onClose: () => void }>) {
  const { toast } = useToast()
  const tableName = request ? request.table.split(' · ')[0] : ''

  return (
    <Drawer open={!!request} onClose={onClose} title={request ? `Call from ${tableName}` : ''}>
      {request ? (
        <Stack gap={5}>
          <Row gap={2} align="center">
            <StatusBadge status={request.status} />
          </Row>

          <Stack gap={1}>
            <Text size="sm" tone="text-muted">
              Response time
            </Text>
            <Text size="2xl" weight="medium" tone={request.slow ? 'text-danger' : 'text'}>
              {request.response}
            </Text>
            <Text size="sm" tone="text-muted">
              {request.slow ? 'Over the 2 min target' : 'Within the 2 min target'}
            </Text>
          </Stack>

          <Box radius="card" p={4} bg="page">
            <Stack gap={2}>
              <Line label="Called at" value={request.time} />
              <Line label="Table" value={request.table} />
              <Line label="Guests" value={request.guests} />
              <Line label="Reason" value={request.reason} />
              <Line label="Answered by" value={request.by} />
            </Stack>
          </Box>

          <Stack gap={2}>
            <Text size="sm" weight="medium">
              Guest note
            </Text>
            <Box border="border" radius="card" p={3}>
              <Text size="sm" tone={request.note ? 'text' : 'text-muted'}>
                {request.note || 'The guest didn’t add a note.'}
              </Text>
            </Box>
          </Stack>

          <Stack gap={3}>
            <Text size="sm" weight="medium">
              Activity
            </Text>
            <Stack gap={3}>
              {request.events.map((e) => (
                <Row key={`${e.label}-${e.time}`} gap={3} align="center">
                  <span
                    aria-hidden="true"
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 9999,
                      background: EVENT_COLOR[e.kind],
                      flexShrink: 0,
                    }}
                  />
                  <Text size="sm">{e.label}</Text>
                  <Spacer grow />
                  <Text size="sm" tone="text-muted">
                    {e.time}
                  </Text>
                </Row>
              ))}
            </Stack>
          </Stack>

          <Row gap={3} align="center">
            <Button variant="secondary" onClick={() => toast(`Opened ${tableName}`, 'info')}>
              View table
            </Button>
            <Spacer grow />
            {request.status === 'progress' ? (
              <Button
                variant="primary"
                onClick={() => {
                  toast('Call marked as done', 'success')
                  onClose()
                }}
              >
                Mark as done
              </Button>
            ) : null}
          </Row>
        </Stack>
      ) : null}
    </Drawer>
  )
}
