import { Stepper } from './stepper'
import { Stack } from '../../primitives/layout/stack/stack'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const steps = [
  { label: 'Details', sub: 'Name & area' },
  { label: 'QR code', sub: 'Generate' },
  { label: 'Review', sub: 'Confirm' },
]

const story: StoryModule = {
  name: 'Stepper',
  states: [
    {
      label: 'Horizontal — step 2 of 3',
      render: () => (
        <Box maxW="lg">
          <Stepper steps={steps} current={1} />
        </Box>
      ),
    },
    {
      label: 'Vertical',
      render: () => (
        <Stack>
          <Stepper steps={steps} current={1} orientation="vertical" />
        </Stack>
      ),
    },
  ],
}

export default story
