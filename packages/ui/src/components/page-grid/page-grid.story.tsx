import { useState } from 'react'
import { PageGrid, type PageGridItem } from './page-grid'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [pages, setPages] = useState<PageGridItem[]>([
    { id: 'a', src: null, state: 'good' },
    { id: 'b', src: null, state: 'blurry' },
    { id: 'c', src: null, state: 'uploading', progress: 0.4 },
  ])
  return (
    <Box maxW="sm">
      <PageGrid
        pages={pages}
        onReorder={(ids) => setPages((p) => ids.map((id) => p.find((x) => x.id === id)).filter((x): x is PageGridItem => Boolean(x)))}
        onRemove={(id) => setPages((p) => p.filter((x) => x.id !== id))}
        onAdd={() => setPages((p) => [...p, { id: `n${p.length}`, src: null, state: 'good' }])}
      />
    </Box>
  )
}
const story: StoryModule = { name: 'PageGrid', states: [{ label: 'Three pages (hold to reorder)', render: () => <Demo /> }] }
export default story
