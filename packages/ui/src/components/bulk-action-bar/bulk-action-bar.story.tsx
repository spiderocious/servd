import { BulkActionBar } from './bulk-action-bar'
import type { StoryModule } from '../../_preview/story-types'

const noop = (): void => undefined

const story: StoryModule = {
  name: 'BulkActionBar',
  states: [
    {
      label: '10 selected',
      render: () => (
        <div style={{ position: 'relative', height: 120, width: '100%' }}>
          <BulkActionBar
            count={10}
            onClear={noop}
            actions={[
              { label: 'Download QR codes', onSelect: noop },
              { label: 'Menu groups', onSelect: noop },
              { label: 'Move to area', onSelect: noop },
              { label: 'Pause ordering', onSelect: noop },
              { label: 'Delete', onSelect: noop, destructive: true },
            ]}
          />
        </div>
      ),
    },
  ],
}

export default story
