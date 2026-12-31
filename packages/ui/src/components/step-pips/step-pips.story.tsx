import { StepPips } from './step-pips'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'StepPips',
  states: [
    {
      label: 'Two-step wizard',
      render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <StepPips total={2} current={1} />
          <StepPips total={2} current={2} />
        </div>
      ),
    },
  ],
}

export default story
