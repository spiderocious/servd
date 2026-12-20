import { useState } from 'react'
import { Drawer, type DrawerDirection } from './drawer'
import { Button } from '../../primitives/button/button'
import { Row } from '../../primitives/layout/row/row'
import type { StoryModule } from '../../_preview/story-types'

// `kind` tracks which drawer to open: 'auto' uses the responsive default (no direction prop) → bottom
// sheet on phone, right drawer at md+ (resize the preview to see it switch); 'right'/'bottom' pin it.
type Kind = 'auto' | DrawerDirection

function Demo() {
  const [kind, setKind] = useState<Kind | null>(null)
  return (
    <>
      <Row gap={3}>
        <Button onClick={() => setKind('auto')}>Open responsive drawer</Button>
        <Button variant="secondary" onClick={() => setKind('right')}>Pin right</Button>
        <Button variant="secondary" onClick={() => setKind('bottom')}>Pin bottom</Button>
      </Row>
      <Drawer
        open={kind !== null}
        // 'auto' → omit direction so Drawer picks it by breakpoint; otherwise pin it.
        direction={kind === 'auto' || kind === null ? undefined : kind}
        title="Filters"
        onClose={() => setKind(null)}
      >
        <p className="text-sm text-text-muted">
          Drawer body content — scrolls when it overflows. The responsive drawer is a bottom sheet below
          768px and a right panel at/above it; resize to see the switch.
        </p>
      </Drawer>
    </>
  )
}

const story: StoryModule = {
  name: 'Drawer',
  states: [{ label: 'responsive default · pin right · pin bottom (interactive)', render: () => <Demo /> }],
}

export default story
