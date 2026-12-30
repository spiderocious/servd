import { useState } from 'react'
import { SupportPanel } from './support-panel'
import { Button } from '../../primitives/button'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Open Help and support
      </Button>
      <SupportPanel open={open} onClose={() => setOpen(false)} title="Your conversations">
        Nothing here yet.
      </SupportPanel>
    </>
  )
}
const story: StoryModule = { name: 'SupportPanel', states: [{ label: 'Shell', render: () => <Demo /> }] }
export default story
