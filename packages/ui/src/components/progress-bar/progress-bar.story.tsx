import { ProgressBar } from './progress-bar'
import { Stack } from '../../primitives/layout/stack/stack'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'ProgressBar',
  states: [
    {
      label: 'Onboarding — 1 of 4 done',
      render: () => (
        <Box w="full" maxW="md">
          <Stack gap={4}>
            <ProgressBar value={1} max={4} label="Onboarding" />
            <ProgressBar value={3} max={4} fillClassName="bg-positive" />
            <ProgressBar value={4} max={4} size="sm" />
          </Stack>
        </Box>
      ),
    },
  ],
}

export default story
