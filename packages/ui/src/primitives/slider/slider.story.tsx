import { useState } from 'react'
import { Slider } from './slider'
import { Box } from '../layout/box/box'
import { Stack } from '../layout/stack/stack'
import { Text } from '../text/text'
import type { StoryModule } from '../../_preview/story-types'

function Demo({ disabled = false }: { disabled?: boolean }) {
  const [value, setValue] = useState(1.5)
  return (
    <Box maxW="xs">
      <Stack gap={2}>
        <Slider value={value} onChange={setValue} min={1} max={4} step={0.01} aria-label="Zoom" disabled={disabled} />
        <Text size="sm" tone="text-muted">
          Zoom: {value.toFixed(2)}×
        </Text>
      </Stack>
    </Box>
  )
}

const story: StoryModule = {
  name: 'Slider',
  states: [
    { label: 'Zoom slider (1–4×)', render: () => <Demo /> },
    { label: 'Disabled', render: () => <Demo disabled /> },
  ],
}

export default story
