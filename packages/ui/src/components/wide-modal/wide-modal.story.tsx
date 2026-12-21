import { useState } from 'react'
import { WideModal } from './wide-modal'
import { Button } from '../../primitives/button/button'
import { Row } from '../../primitives/layout/row/row'
import { Text } from '../../primitives/text/text'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open wide modal</Button>
      <WideModal
        open={open}
        onClose={() => setOpen(false)}
        label="Table 4"
        header={
          <Row gap={3} align="center" style={{ padding: '20px 24px 8px' }}>
            <Text weight="medium">Tables &amp; QR › Table 4</Text>
            <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>
              Close
            </Button>
          </Row>
        }
        footer={<Button>Download PNG</Button>}
      >
        <div style={{ padding: 24, minHeight: 320 }}>
          <Text>Two-column editor goes here.</Text>
        </div>
      </WideModal>
    </>
  )
}

const story: StoryModule = { name: 'WideModal', states: [{ label: 'Default', render: () => <Demo /> }] }

export default story
