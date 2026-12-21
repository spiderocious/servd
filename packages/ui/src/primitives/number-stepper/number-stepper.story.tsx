import { useState } from 'react'
import { NumberStepper } from './number-stepper'
import { Row } from '../layout/row/row'
import type { StoryModule } from '../../_preview/story-types'

function Demo({ start, min, max }: { start: number; min?: number; max?: number }) {
  const [v, setV] = useState(start)
  return <NumberStepper label="Seats" value={v} onChange={setV} {...(min !== undefined ? { min } : {})} {...(max !== undefined ? { max } : {})} />
}

const story: StoryModule = {
  name: 'NumberStepper',
  states: [
    { label: 'Default', render: () => <Demo start={4} /> },
    {
      label: 'At the limits',
      render: () => (
        <Row gap={4}>
          <Demo start={1} />
          <Demo start={8} max={8} />
        </Row>
      ),
    },
  ],
}

export default story
