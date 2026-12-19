import { useState } from 'react'
import { Tabs } from './tabs'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [tab, setTab] = useState('all')
  return (
    <Box maxW="lg">
      <Tabs
        tabs={[
          { id: 'all', label: 'All items', count: 24 },
          { id: 'categories', label: 'Categories', count: 6 },
          { id: 'addons', label: 'Add-ons', count: 3 },
        ]}
        value={tab}
        onChange={setTab}
        label="Menu sections"
      />
      <p className="pt-[16px] text-sm text-text-muted">Active: {tab}</p>
    </Box>
  )
}

function NoCounts() {
  const [tab, setTab] = useState('profile')
  return (
    <Box maxW="lg">
      <Tabs
        tabs={[
          { id: 'profile', label: 'Profile' },
          { id: 'billing', label: 'Billing' },
          { id: 'team', label: 'Team' },
        ]}
        value={tab}
        onChange={setTab}
        label="Settings"
      />
    </Box>
  )
}

const story: StoryModule = {
  name: 'Tabs',
  states: [
    { label: 'Underline tabs with count chips', render: () => <Demo /> },
    { label: 'Label-only tabs (settings)', render: () => <NoCounts /> },
  ],
}

export default story
