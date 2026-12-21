import { useState } from 'react'
import { Sheet } from './sheet'
import { StepBars } from '../step-bars/step-bars'
import { Button } from '../../primitives/button/button'
import { Text } from '../../primitives/text/text'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open sheet</Button>
      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title="New table"
        subtitle="Step 1 of 3 · Where is this table?"
        belowHeader={<StepBars steps={[{ label: 'Table details' }, { label: 'Ordering' }, { label: 'QR code' }]} current={0} />}
        footer={
          <>
            <Button variant="secondary" weight="medium" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button weight="medium">Continue</Button>
          </>
        }
      >
        <Text>Body content scrolls; the footer stays put.</Text>
      </Sheet>
    </>
  )
}

const story: StoryModule = { name: 'Sheet', states: [{ label: 'With stepper + footer', render: () => <Demo /> }] }

export default story
