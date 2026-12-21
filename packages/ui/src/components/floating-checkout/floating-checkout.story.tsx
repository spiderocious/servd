import { FloatingCheckout } from './floating-checkout'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'FloatingCheckout',
  states: [
    {
      label: 'Six orders (fixed to the bottom of the viewport)',
      render: () => <FloatingCheckout count={6} onView={() => undefined} onEdit={() => undefined} onCheckout={() => undefined} />,
    },
  ],
}

export default story
