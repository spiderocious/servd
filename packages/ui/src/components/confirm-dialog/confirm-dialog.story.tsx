import { useState } from 'react'
import { ConfirmDialog } from './confirm-dialog'
import { Button } from '../../primitives/button/button'
import { Row } from '../../primitives/layout/row/row'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [which, setWhich] = useState<'default' | 'danger' | null>(null)
  return (
    <>
      <Row gap={3}>
        <Button variant="secondary" onClick={() => setWhich('default')}>Confirm (default)</Button>
        <Button variant="danger" onClick={() => setWhich('danger')}>Confirm (danger)</Button>
      </Row>
      <ConfirmDialog
        open={which === 'default'}
        title="Save changes?"
        description="Your edits will be applied immediately."
        confirmLabel="Save"
        onConfirm={() => setWhich(null)}
        onCancel={() => setWhich(null)}
      />
      <ConfirmDialog
        open={which === 'danger'}
        title="Cancel this order?"
        description="This can't be undone."
        confirmLabel="Cancel order"
        danger
        onConfirm={() => setWhich(null)}
        onCancel={() => setWhich(null)}
      />
    </>
  )
}

const story: StoryModule = {
  name: 'ConfirmDialog',
  states: [{ label: 'default / danger (interactive)', render: () => <Demo /> }],
}

export default story
