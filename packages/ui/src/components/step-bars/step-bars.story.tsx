import { StepBars } from './step-bars'
import { Box } from '../../primitives/layout/box/box'
import { Stack } from '../../primitives/layout/stack/stack'
import type { StoryModule } from '../../_preview/story-types'

const STEPS = [{ label: 'Table details' }, { label: 'Ordering' }, { label: 'QR code' }]

const story: StoryModule = {
  name: 'StepBars',
  states: [
    {
      label: 'Step 1 / 2 / 3',
      render: () => (
        <Box bg="panel" radius="card" p={5} style={{ width: 472 }}>
          <Stack gap={6}>
            <StepBars steps={STEPS} current={0} />
            <StepBars steps={STEPS} current={1} />
            <StepBars steps={STEPS} current={2} />
          </Stack>
        </Box>
      ),
    },
  ],
}

export default story
