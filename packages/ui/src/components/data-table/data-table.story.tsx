import { useState } from 'react'
import { DataTable } from './data-table'
import type { DataTableColumn } from './data-table'
import { Pagination } from '../pagination/pagination'
import { Badge } from '../badge/badge'
import type { StoryModule } from '../../_preview/story-types'

interface TableRow {
  id: string
  name: string
  area: string
  status: 'Ordering' | 'Free' | 'Paused'
  covers: number
}

const DATA: TableRow[] = [
  { id: 't1', name: 'Table 1', area: 'Main floor', status: 'Ordering', covers: 4 },
  { id: 't2', name: 'Table 2', area: 'Main floor', status: 'Free', covers: 2 },
  { id: 't3', name: 'Table 3', area: 'Terrace', status: 'Paused', covers: 6 },
  { id: 't4', name: 'Table 4', area: 'Terrace', status: 'Free', covers: 2 },
]

const statusTone = { Ordering: 'positive', Free: 'default', Paused: 'warning' } as const

const LOADING_COLUMNS: DataTableColumn<TableRow>[] = [
  { key: 'name', header: 'Table', cell: (r) => r.name, cardTitle: true },
  { key: 'area', header: 'Area', cell: (r) => r.area },
  { key: 'status', header: 'Status', cell: (r) => r.status },
  { key: 'covers', header: 'Covers', align: 'end', cell: (r) => r.covers },
]

function Demo() {
  const [page, setPage] = useState(1)
  const [rows, setRows] = useState(20)
  const [sel, setSel] = useState<Set<string>>(new Set())

  const columns: DataTableColumn<TableRow>[] = [
    { key: 'name', header: 'Table', cell: (r) => <span className="font-medium">{r.name}</span>, cardTitle: true },
    { key: 'area', header: 'Area', cell: (r) => r.area },
    { key: 'status', header: 'Status', cell: (r) => <Badge variant={statusTone[r.status]}>{r.status}</Badge> },
    { key: 'covers', header: 'Covers', align: 'end', cell: (r) => r.covers },
  ]

  return (
    <DataTable
      columns={columns}
      rows={DATA}
      rowKey={(r) => r.id}
      selectable
      selectedKeys={sel}
      onSelectionChange={setSel}
      rowActions={(r) => [
        { label: 'Edit table', onSelect: () => {} },
        { label: 'View QR', onSelect: () => {} },
        { label: `Delete ${r.name}`, destructive: true, onSelect: () => {} },
      ]}
      label="Tables"
      pagination={
        <Pagination
          page={page}
          pages={4}
          onPage={(p) => setPage(Math.max(1, Math.min(4, p)))}
          total={DATA.length}
          noun={['table', 'tables']}
          rows={rows}
          onRows={setRows}
        />
      }
    />
  )
}

const story: StoryModule = {
  name: 'DataTable',
  states: [
    { label: 'Tables grid — selectable, row ⋮ menu, pagination (resize below 768 for cards)', render: () => <Demo /> },
    {
      label: 'Loading — shape-matched skeleton rows (resize below 768 for card skeletons)',
      render: () => (
        <DataTable
          columns={LOADING_COLUMNS}
          rows={[]}
          rowKey={(r) => r.id}
          selectable
          rowActions={() => []}
          label="Tables (loading)"
          loading
        />
      ),
    },
  ],
}

export default story
