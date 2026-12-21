import { useMemo, useState } from 'react'
import { Badge, Box, Button, type DataTableColumn, DataTable, Input, PageNav, Row, Select, Stack, Text } from '@servd/ui'
import { Download } from '@icons'
import { useAuditExport } from '../api/use-audit-export'
import {
  AUDIT_ACTIONS,
  AUDIT_EVENTS,
  AUDIT_PEOPLE,
  AUDIT_TOTAL,
  type AuditEvent,
} from '../parts/audit-events'
import { toneForId, PersonCell } from '../widgets/person-cell'
import { SettingsHeader } from '../widgets/settings-chrome'

const PAGE_SIZE = 8

/** Max "days ago" a date range includes. "Today" is day 0 only; the rest are rolling windows. */
const RANGE_DAYS: Record<string, number> = { '1': 0, '7': 7, '30': 30, '365': 365 }

/** Turn a "days ago" offset into a short date label, e.g. `4 Dec`. Computed once per render from
 * today so the seed needs no absolute dates. */
function dateLabel(daysAgo: number): string {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  return d.toLocaleDateString('en-NG', { day: 'numeric', month: 'short' })
}

export function AuditTab() {
  const { start: startExport, busy: exporting } = useAuditExport()
  const [query, setQuery] = useState('')
  const [person, setPerson] = useState('all')
  const [action, setAction] = useState('all')
  const [range, setRange] = useState('365')
  const [page, setPage] = useState(1)

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    const maxDays = RANGE_DAYS[range] ?? 365
    return AUDIT_EVENTS.filter(
      (e) =>
        (person === 'all' || e.person === person) &&
        (action === 'all' || e.action === action) &&
        e.day <= maxDays &&
        (!q || [e.person, e.action, e.details, e.where].some((v) => v.toLowerCase().includes(q))),
    )
  }, [query, person, action, range])

  const filtered =
    query.trim() !== '' || person !== 'all' || action !== 'all' || range !== '365'
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = rows.slice((current - 1) * PAGE_SIZE, (current - 1) * PAGE_SIZE + PAGE_SIZE)
  const reset = () => setPage(1)

  const columns: DataTableColumn<AuditEvent>[] = [
    { key: 'time', header: 'Time', cell: (e) => <Text>{`${dateLabel(e.day)} · ${e.time}`}</Text> },
    {
      key: 'person',
      header: 'Person',
      cardTitle: true,
      cell: (e) => <PersonCell name={e.person} sub={e.role} tone={toneForId(e.person)} />,
    },
    { key: 'action', header: 'Action', cell: (e) => <Badge variant="default">{e.action}</Badge> },
    { key: 'details', header: 'Details', cell: (e) => <Text>{e.details}</Text> },
    { key: 'where', header: 'Where', cell: (e) => <Text>{e.where}</Text> },
  ]

  return (
    <Stack gap={5}>
      <SettingsHeader
        title="Audit log"
        description="Every change made in Servd: who made it, when and where. Kept for 12 months."
        actions={
          <Button
            variant="secondary"
            leftIcon={<Download size={16} />}
            loading={exporting}
            disabled={exporting}
            onClick={startExport}
          >
            {exporting ? 'Preparing…' : 'Export PDF'}
          </Button>
        }
      />

      <Row gap={3} align="center" style={{ flexWrap: 'wrap' }}>
        <Box style={{ flex: 1, minWidth: 220 }}>
          <Input
            type="search"
            aria-label="Search audit log"
            placeholder="Search actions, people or orders"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              reset()
            }}
          />
        </Box>
        <Select
          aria-label="Person"
          value={person}
          onChange={(e) => {
            setPerson(e.target.value)
            reset()
          }}
        >
          <option value="all">Everyone</option>
          {AUDIT_PEOPLE.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </Select>
        <Select
          aria-label="Action"
          value={action}
          onChange={(e) => {
            setAction(e.target.value)
            reset()
          }}
        >
          <option value="all">All actions</option>
          {AUDIT_ACTIONS.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </Select>
        <Select
          aria-label="Date range"
          value={range}
          onChange={(e) => {
            setRange(e.target.value)
            reset()
          }}
        >
          <option value="1">Today</option>
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="365">Last 12 months</option>
        </Select>
      </Row>

      <DataTable
        label="Audit log"
        density="compact"
        columns={columns}
        rows={visible}
        rowKey={(e) => e.id}
        emptyState={
          <Stack gap={3} align="start">
            <Box py={6}>
              <Text tone="text-muted">No events match these filters.</Text>
            </Box>
            <Button
              variant="secondary"
              onClick={() => {
                setQuery('')
                setPerson('all')
                setAction('all')
                setRange('365')
                reset()
              }}
            >
              Clear filters
            </Button>
          </Stack>
        }
      />

      {/* The footer sticks to the bottom of the scrolling content so the pager stays reachable while
       * paging through a long log. The panel background + top border keep table rows from showing
       * through as they scroll underneath. */}
      <Box
        bg="panel"
        style={{
          position: 'sticky',
          bottom: 0,
          paddingBlock: 12,
          borderTop: '1px solid var(--color-border-subtle)',
          zIndex: 1,
        }}
      >
        <Row gap={4} align="center" style={{ flexWrap: 'wrap' }}>
          <Text size="sm" tone="text-muted" style={{ flex: 1, minWidth: 180 }}>
            {filtered
              ? `Showing ${visible.length} of ${rows.length.toLocaleString('en-NG')} matching events`
              : `Showing ${visible.length} of ${AUDIT_TOTAL.toLocaleString('en-NG')} events`}
          </Text>
          <PageNav page={current} pages={pages} onPage={(p) => setPage(p)} />
        </Row>
      </Box>
    </Stack>
  )
}
