import { useState } from 'react'
import { OrderProgressCard } from './order-progress-card'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [id, setId] = useState('1')
  return (
    <div style={{ maxWidth: 446 }}>
      <OrderProgressCard
        activeId={id}
        onSelect={setId}
        orders={[
          {
            id: '1',
            label: 'Order 1',
            steps: [
              { title: 'Order placed', detail: 'November 26, 2026 at 12:30PM', state: 'done' },
              { title: 'Order is being prepared', detail: 'Time spent: 26:09', state: 'active' },
              { title: 'Order is ready', state: 'pending' },
              { title: 'Served', state: 'pending' },
            ],
            action: { label: 'Pay now', onClick: () => undefined },
          },
          { id: '2', label: 'Order 2', steps: [{ title: 'Order placed', detail: 'Just now', state: 'done' }, { title: 'Order is being prepared', state: 'pending' }] },
        ]}
      />
    </div>
  )
}

const story: StoryModule = { name: 'OrderProgressCard', states: [{ label: 'Two orders, first selected', render: () => <Demo /> }] }
export default story
