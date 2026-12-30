import { useState } from 'react'
import { NumberedPagination } from './numbered-pagination'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo({ compact }: Readonly<{ compact?: boolean }>) {
  const [page, setPage] = useState(1)
  const [rows, setRows] = useState(10)
  const total = 412
  const pages = Math.ceil(total / rows)
  return (
    <Box maxW="lg" p={4} radius="card" border="border" bg="panel">
      <NumberedPagination
        page={page}
        pages={pages}
        onPage={setPage}
        summary={`Showing ${rows} of ${total} sales`}
        compact={compact}
        rows={compact ? undefined : rows}
        onRows={compact ? undefined : (r) => { setRows(r); setPage(1) }}
      />
    </Box>
  )
}

const story: StoryModule = {
  name: 'NumberedPagination',
  states: [
    { label: 'Numbered pages + rows per page', render: () => <Demo /> },
    { label: 'Compact (phone): Previous / Next', render: () => <Demo compact /> },
  ],
}

export default story
