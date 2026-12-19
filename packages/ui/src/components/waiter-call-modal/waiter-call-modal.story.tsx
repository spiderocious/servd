import { WaiterCallModal } from './waiter-call-modal'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'WaiterCallModal',
  states: [
    {
      label: 'finding',
      render: () => (
        <Box maxW="sm">
          <WaiterCallModal
            callState="finding"
            tableLabel="Table 12"
            reason="Need a hand"
            etaSeconds={158}
            etaTotalSeconds={180}
            onCancel={() => {}}
            onClose={() => {}}
          />
        </Box>
      ),
    },
    {
      label: 'on the way',
      render: () => (
        <Box maxW="sm">
          <WaiterCallModal
            callState="on_the_way"
            tableLabel="Table 12"
            etaSeconds={64}
            etaTotalSeconds={180}
            steps={[
              { label: 'Request sent', subtitle: '12:31 pm', state: 'done' },
              { label: 'Accepted by Ada', subtitle: '12:31 pm', state: 'done' },
              { label: 'On the way', subtitle: 'Ada', state: 'active' },
              { label: 'At your table', state: 'pending' },
            ]}
            onCancel={() => {}}
            onClose={() => {}}
          />
        </Box>
      ),
    },
    {
      label: 'arrived',
      render: () => (
        <Box maxW="sm">
          <WaiterCallModal
            callState="arrived"
            tableLabel="Table 12"
            etaSeconds={0}
            etaTotalSeconds={180}
            steps={[
              { label: 'Request sent', subtitle: '12:31 pm', state: 'done' },
              { label: 'Accepted by Ada', subtitle: '12:31 pm', state: 'done' },
              { label: 'On the way', subtitle: 'Ada', state: 'done' },
              { label: 'At your table', subtitle: 'Now', state: 'active' },
            ]}
            onClose={() => {}}
          />
        </Box>
      ),
    },
  ],
}

export default story
