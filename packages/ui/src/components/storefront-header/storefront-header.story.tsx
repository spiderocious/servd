import { useState } from 'react'
import { StorefrontHeader } from './storefront-header'
import type { StoryModule } from '../../_preview/story-types'

function Demo({ cartCount = 3 }: { cartCount?: number }) {
  const [q, setQ] = useState('')
  return (
    <StorefrontHeader
      name="The Peppersoup Villa"
      location="Bodija, Ibadan"
      hours="Open until 11:45 PM"
      tableLabel="Table 2"
      search={q}
      onSearchChange={setQ}
      cartCount={cartCount}
      onCart={() => undefined}
      onCallWaiter={() => undefined}
      onThemeToggle={() => undefined}
    />
  )
}

const story: StoryModule = {
  name: 'StorefrontHeader',
  states: [
    { label: 'With basket', render: () => <Demo /> },
    { label: 'Empty basket', render: () => <Demo cartCount={0} /> },
  ],
}

export default story
