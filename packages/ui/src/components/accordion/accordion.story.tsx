import { useState } from 'react'
import { Accordion, AccordionItem } from './accordion'
import { Badge } from '../badge/badge'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [open, setOpen] = useState<string | null>('size')
  const toggle = (id: string) => setOpen((cur) => (cur === id ? null : id))
  return (
    <Box maxW="lg">
      <Accordion>
        <AccordionItem header="Size" open={open === 'size'} onToggle={() => toggle('size')} headerExtra={<Badge variant="default">3 options</Badge>}>
          <p>Small, Medium, Large — each with its own price.</p>
        </AccordionItem>
        <AccordionItem header="Add-ons" open={open === 'addons'} onToggle={() => toggle('addons')}>
          <p>Extra cheese, bacon, avocado.</p>
        </AccordionItem>
        <AccordionItem header="Unavailable section" open={false} onToggle={() => {}} disabled>
          <p>Disabled.</p>
        </AccordionItem>
      </Accordion>
    </Box>
  )
}

const story: StoryModule = {
  name: 'Accordion',
  states: [{ label: 'Single-open group with a badge + a disabled item', render: () => <Demo /> }],
}

export default story
