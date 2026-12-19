import { useState } from 'react'
import { DateRangePicker } from './date-range-picker'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [range, setRange] = useState('7d')
  return (
    <Box maxW="md">
      <DateRangePicker value={range} onChange={setRange} rangeLabel="28 Nov – 4 Dec" />
    </Box>
  )
}

const story: StoryModule = {
  name: 'DateRangePicker',
  states: [{ label: 'Preset range pill + resolved-span label', render: () => <Demo /> }],
}

export default story
