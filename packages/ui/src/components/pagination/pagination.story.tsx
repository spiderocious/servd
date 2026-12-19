import { useState } from 'react'
import { Pagination } from './pagination'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [page, setPage] = useState(1)
  const [rows, setRows] = useState(20)
  const pages = 4
  return (
    <Box maxW="lg" p={4} radius="card" border="border" bg="panel">
      <Pagination
        page={page}
        pages={pages}
        onPage={(p) => setPage(Math.max(1, Math.min(pages, p)))}
        total={73}
        noun={['table', 'tables']}
        rows={rows}
        onRows={setRows}
      />
    </Box>
  )
}

const story: StoryModule = {
  name: 'Pagination',
  states: [{ label: 'Paged list footer (navigate + rows-per-page menu)', render: () => <Demo /> }],
}

export default story
