import { useState } from 'react'
import { FilterChecklist, FilterPanel } from './filter-panel'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [status, setStatus] = useState<Set<string>>(new Set(['paid']))
  return (
    <div style={{ position: 'relative', height: 520, width: '100%' }}>
      <FilterPanel
        open
        onClose={() => undefined}
        onClear={() => setStatus(new Set())}
        onApply={() => undefined}
        sections={[
          { id: 'date', label: 'Date', pane: <p>Date pane</p> },
          {
            id: 'status',
            label: 'Status',
            count: status.size,
            pane: (
              <FilterChecklist
                options={[
                  { value: 'paid', label: 'Paid' },
                  { value: 'unpaid', label: 'Pending' },
                  { value: 'partial', label: 'Partially refunded' },
                  { value: 'refunded', label: 'Refunded' },
                  { value: 'cancelled', label: 'Cancelled' },
                ]}
                value={status}
                onChange={setStatus}
              />
            ),
          },
        ]}
      />
    </div>
  )
}

const story: StoryModule = { name: 'FilterPanel', states: [{ label: 'Popover', render: () => <Demo /> }] }
export default story
