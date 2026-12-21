import { useState } from 'react'
import { GuestNameSheet } from './guest-name-sheet'
import type { StoryModule } from '../../_preview/story-types'

function Demo({ error }: { error?: string }) {
  const [v, setV] = useState('')
  return (
    <div style={{ position: 'relative', height: 420, overflow: 'hidden', transform: 'translateZ(0)' }}>
      <GuestNameSheet restaurantName="Jollof Palace" value={v} onChange={setV} error={error ?? null} onSubmit={() => {}} />
    </div>
  )
}

const story: StoryModule = {
  name: 'GuestNameSheet',
  states: [
    { label: 'Default', render: () => <Demo /> },
    { label: 'With error', render: () => <Demo error="Please enter your name." /> },
  ],
}

export default story
