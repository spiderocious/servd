import { useState } from 'react'
import { SegmentedControl } from './segmented-control'
import { Stack } from '../layout/stack/stack'
import { Box } from '../layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [cycle, setCycle] = useState<'monthly' | 'annually'>('annually')
  const [view, setView] = useState<'list' | 'grid' | 'map'>('list')
  return (
    <Box maxW="md">
      <Stack gap={5}>
        <SegmentedControl
          label="Billing cycle"
          value={cycle}
          onChange={setCycle}
          options={[
            { value: 'monthly', label: 'Monthly' },
            { value: 'annually', label: 'Annually' },
          ]}
        />
        <SegmentedControl
          label="View"
          size="sm"
          fill
          value={view}
          onChange={setView}
          options={[
            { value: 'list', label: 'List' },
            { value: 'grid', label: 'Grid' },
            { value: 'map', label: 'Map' },
          ]}
        />
      </Stack>
    </Box>
  )
}

const story: StoryModule = {
  name: 'SegmentedControl',
  states: [{ label: 'Two-way + fill three-way', render: () => <Demo /> }],
}

export default story
