import { WaiterStatusStep } from './waiter-status-step'
import { Stack } from '../../primitives/layout/stack/stack'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'WaiterStatusStep',
  states: [
    {
      label: 'done → active → pending timeline',
      render: () => (
        <Box maxW="xs">
          <Stack gap="2xs">
            <WaiterStatusStep label="Call received" subtitle="2:14 PM" state="done" />
            <WaiterStatusStep label="Accepted" subtitle="Ada · 2:14 PM" state="done" />
            <WaiterStatusStep label="On the way" subtitle="Ada" state="active" />
            <WaiterStatusStep label="Resolved" state="pending" />
          </Stack>
        </Box>
      ),
    },
  ],
}

export default story
