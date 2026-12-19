import { useState } from 'react'
import { Drawer, type DrawerDirection } from './drawer'
import { Button } from '../../primitives/button/button'
import { Row } from '../../primitives/layout/row/row'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [dir, setDir] = useState<DrawerDirection | null>(null)
  return (
    <>
      <Row gap={3}>
        <Button onClick={() => setDir('right')}>Open right drawer</Button>
        <Button variant="secondary" onClick={() => setDir('bottom')}>Open bottom drawer</Button>
      </Row>
      <Drawer open={dir !== null} direction={dir ?? 'right'} title="Filters" onClose={() => setDir(null)}>
        <p className="text-sm text-text-muted">Drawer body content — scrolls when it overflows.</p>
      </Drawer>
    </>
  )
}

const story: StoryModule = {
  name: 'Drawer',
  states: [{ label: 'right / bottom (interactive)', render: () => <Demo /> }],
}

export default story
