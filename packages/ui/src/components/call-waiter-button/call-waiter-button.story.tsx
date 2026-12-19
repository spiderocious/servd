import { CallWaiterButton } from './call-waiter-button'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'CallWaiterButton',
  states: [{ label: 'default', render: () => <CallWaiterButton onClick={() => {}} /> }],
}

export default story
