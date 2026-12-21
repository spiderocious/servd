import { WaiterCallModal } from './waiter-call-modal'
import type { StoryModule } from '../../_preview/story-types'

const noop = () => undefined
const tag = 'Table 2 · Get the bill'

const story: StoryModule = {
  name: 'WaiterCallModal',
  states: [
    {
      label: 'Finding you a waiter (fixed overlay)',
      render: () => (
        <WaiterCallModal
          callState="finding"
          tag={tag}
          headline="Finding you a waiter"
          subtitle="Your request is with the floor team. Keep browsing, we’ll update you here."
          seconds={158}
          totalSeconds={180}
          steps={[
            { label: 'Request sent', subtitle: '12:31 pm', state: 'done' },
            { label: 'Waiting for a waiter', subtitle: 'Usually under 30 seconds', state: 'active' },
            { label: 'On the way', state: 'pending' },
            { label: 'At your table', state: 'pending' },
          ]}
          onCancel={noop}
          onClose={noop}
        />
      ),
    },
    {
      label: 'On the way',
      render: () => (
        <WaiterCallModal
          callState="on_the_way"
          tag={tag}
          headline="Tunde is on the way"
          subtitle="He’s bringing your bill to Table 2."
          seconds={84}
          totalSeconds={180}
          steps={[
            { label: 'Request sent', subtitle: '12:31 pm', state: 'done' },
            { label: 'Accepted by Tunde', subtitle: '12:31 pm', state: 'done' },
            { label: 'On the way', subtitle: 'Heading to Table 2', state: 'active' },
            { label: 'At your table', state: 'pending' },
          ]}
          onCancel={noop}
          onClose={noop}
        />
      ),
    },
    {
      label: 'Arrived',
      render: () => (
        <WaiterCallModal
          callState="arrived"
          tag={tag}
          headline="Tunde is at your table"
          subtitle="Arrived in 1 min 52 sec. Need anything else? You can call again any time."
          primary={{ label: 'Done', onClick: noop }}
          onClose={noop}
        />
      ),
    },
    {
      label: 'Taking longer than usual',
      render: () => (
        <WaiterCallModal
          callState="late"
          tag={tag}
          headline="Taking longer than usual"
          subtitle="It’s a busy evening on the floor."
          seconds={42}
          notice="We’ve flagged Table 2 to the manager on duty so someone gets to you soon."
          primary={{ label: 'Call again', onClick: noop, bell: true }}
          onCancel={noop}
          onClose={noop}
        />
      ),
    },
  ],
}

export default story
