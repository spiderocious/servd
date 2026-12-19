import { useState } from 'react'
import { DropdownButton } from './dropdown-button'
import type { MenuItem } from '../../components/menu/menu'
import { Clock, Trash2 } from '@icons'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function RangeDemo() {
  const [range, setRange] = useState('Last 7 days')
  const items: MenuItem[] = ['Today', 'Last 7 days', 'Last 30 days', 'This year'].map((r) => ({
    label: r,
    selected: r === range,
    onSelect: () => setRange(r),
  }))
  return (
    <Box maxW="xs">
      <DropdownButton leftIcon={<Clock size={16} />} items={items} menuLabel="Date range">
        {range}
      </DropdownButton>
    </Box>
  )
}

const actions: MenuItem[] = [
  { label: 'Rename', onSelect: () => {} },
  { label: 'Duplicate', onSelect: () => {} },
  { label: 'Delete', destructive: true, icon: <Trash2 size={16} />, onSelect: () => {} },
]

const story: StoryModule = {
  name: 'DropdownButton',
  states: [
    { label: 'Date-range picker (selected check)', render: () => <RangeDemo /> },
    {
      label: 'Ghost trigger + row actions',
      render: () => (
        <Box maxW="xs">
          <DropdownButton variant="ghost" items={actions} menuLabel="Actions">
            Actions
          </DropdownButton>
        </Box>
      ),
    },
  ],
}

export default story
