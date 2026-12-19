import { ResendTimer } from './resend-timer'
import { Stack } from '../../primitives/layout/stack/stack'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'ResendTimer',
  states: [
    {
      label: 'counting · ready',
      render: () => (
        <Stack gap={3}>
          <ResendTimer secondsLeft={48} />
          <ResendTimer secondsLeft={0} onResend={() => {}} />
        </Stack>
      ),
    },
  ],
}

export default story
