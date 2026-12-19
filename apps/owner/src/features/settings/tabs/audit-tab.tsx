import { useMemo, useState } from 'react'
import { Badge, Box, Button, type DataTableColumn, DataTable, Input, Row, Select, Stack, Text, useToast } from '@servd/ui'
import { ChevronLeft, ChevronRight } from '@icons'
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

export function AuditTab() {
  const { toast } = useToast()
  const [query, setQuery] = useState('')
  const [person, setPerson] = useState('all')
  const [action, setAction] = useState('all')
  const [range, setRange] = useState('7')
  const [page, setPage] = useState(1)

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return AUDIT_EVENTS.filter(
      (e) =>
        (person === 'all' || e.person === person) &&
        (action === 'all' || e.action === action) &&
        (range !== '1' || e.day === 4) &&
        (!q || [e.person, e.action, e.details, e.where].some((v) => v.toLowerCase().includes(q))),
    )
  }, [query, person, action, range])

  const filtered = query.trim() !== '' || person !== 'all' || action !== 'all' || range === '1'
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = rows.slice((current - 1) * PAGE_SIZE, (current - 1) * PAGE_SIZE + PAGE_SIZE)
  const reset = () => setPage(1)

  const columns: DataTableColumn<AuditEvent>[] = [
    { key: 'time', header: 'Time', cell: (e) => <Text>{`${e.day} Dec · ${e.time}`}</Text> },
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
            onClick={() => toast("Exporting audit log. We'll email the CSV when it's ready", 'info')}
          >
            Export CSV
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
                setRange('7')
                reset()
              }}
            >
              Clear filters
            </Button>
          </Stack>
        }
      />

      <Row gap={4} align="center">
        <Text size="sm" tone="text-muted" style={{ flex: 1 }}>
          {filtered
            ? `Showing ${visible.length} of ${rows.length.toLocaleString('en-NG')} matching events`
            : `Showing ${visible.length} of ${AUDIT_TOTAL.toLocaleString('en-NG')} events`}
        </Text>
        <Row gap={1} align="center">
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<ChevronLeft />}
            disabled={current <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </Button>
          <Button
            variant="ghost"
            size="sm"
            rightIcon={<ChevronRight />}
            disabled={current >= pages}
            onClick={() => setPage((p) => Math.min(pages, p + 1))}
          >
            Next
          </Button>
        </Row>
      </Row>
    </Stack>
  )
}
