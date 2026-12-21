import { useState } from 'react'
import { DatePicker } from './date-picker'
import { Box } from '../../primitives/layout/box/box'
import { Row } from '../../primitives/layout/row/row'
import { Text } from '../../primitives/text/text'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [day, setDay] = useState<string | null>(null)
  return (
    <Box maxW="md">
      <Row gap={3} align="center">
        <DatePicker value={day} onChange={setDay} align="start" placeholder="Pick a date" />
        <Text size="sm" tone="text-muted">
          {day ? `Selected: ${day}` : 'Nothing picked'}
        </Text>
      </Row>
    </Box>
  )
}

function Bounded() {
  // Only a two-week window is selectable.
  const [day, setDay] = useState<string | null>(null)
  const today = new Date()
  const iso = (d: Date) => d.toISOString().slice(0, 10)
  const min = new Date(today)
  min.setDate(min.getDate() - 14)
  return (
    <Box maxW="md">
      <DatePicker value={day} onChange={setDay} align="start" minDate={iso(min)} maxDate={iso(today)} />
    </Box>
  )
}

const story: StoryModule = {
  name: 'DatePicker',
  states: [
    { label: 'Pick a single day (future disabled)', render: () => <Demo /> },
    { label: 'Bounded to the last 14 days', render: () => <Bounded /> },
  ],
}

export default story
