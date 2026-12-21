import { useState } from 'react'
import { PageNav } from './page-nav'
import { Box } from '../../primitives/layout/box/box'
import { Stack } from '../../primitives/layout/stack/stack'
import { Text } from '../../primitives/text/text'
import type { StoryModule } from '../../_preview/story-types'

function Demo({ pages, initial }: { pages: number; initial: number }) {
  const [page, setPage] = useState(initial)
  return (
    <Box maxW="lg" p={4} radius="card" border="border" bg="panel">
      <Stack gap={3}>
        <Text size="sm" tone="text-muted">
          Page {page} of {pages}
        </Text>
        <PageNav page={page} pages={pages} onPage={(p) => setPage(Math.max(1, Math.min(pages, p)))} />
      </Stack>
    </Box>
  )
}

const story: StoryModule = {
  name: 'PageNav',
  states: [
    { label: 'Long list (ellipsis both sides)', render: () => <Demo pages={150} initial={7} /> },
    { label: 'First page (prev disabled)', render: () => <Demo pages={150} initial={1} /> },
    { label: 'Short list (no ellipsis)', render: () => <Demo pages={5} initial={3} /> },
  ],
}

export default story
