import { useState } from 'react'
import { Modal } from './modal'
import { Button } from '../../primitives/button/button'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal open={open} title="Edit item" onClose={() => setOpen(false)}>
        <p className="text-sm text-text-muted">
          Modal body content goes here. Click the scrim or the ✕ to close.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={() => setOpen(false)}>Save</Button>
        </div>
      </Modal>
    </>
  )
}

const story: StoryModule = {
  name: 'Modal',
  states: [{ label: 'open/close (interactive)', render: () => <Demo /> }],
}

export default story
