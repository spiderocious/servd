import { PinPrompt } from './pin-prompt'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'PinPrompt',
  states: [
    {
      label: 'Default',
      render: () => <PinPrompt open title="Request a payout" onSubmit={async () => undefined} onCancel={() => undefined} />,
    },
    {
      label: 'Wrong PIN → inline error',
      render: () => (
        <PinPrompt
          open
          onSubmit={async () => {
            throw new Error('That PIN is incorrect.')
          }}
          onCancel={() => undefined}
        />
      ),
    },
  ],
}

export default story
