import { useState } from 'react'
import { FilterTabs } from './filter-tabs'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [v, setV] = useState('all')
  return (
    <FilterTabs
      value={v}
      onChange={setV}
      label="Filter"
      tabs={[
        { id: 'all', label: 'All', count: 8 },
        { id: 'setting-up', label: 'Setting up', count: 1 },
        { id: 'on-trial', label: 'On trial', count: 1 },
        { id: 'active', label: 'Active', count: 5 },
        { id: 'ended', label: 'Ended', count: 1 },
      ]}
    />
  )
}

const story: StoryModule = {
  name: 'FilterTabs',
  states: [{ label: 'Status filter', render: () => <Demo /> }],
}

export default story
