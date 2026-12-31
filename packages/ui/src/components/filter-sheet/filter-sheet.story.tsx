import { useState } from 'react'
import { FilterSheet } from './filter-sheet'
import { Button } from '../../primitives/button/button'
import { Select } from '../../primitives/select/select'
import { Stack } from '../../primitives/layout/stack/stack'
import { Text } from '../../primitives/text'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Filter orders
      </Button>
      <FilterSheet
        open={open}
        title="Filter orders"
        applyLabel="Show 12 orders"
        onApply={() => setOpen(false)}
        onClear={() => {}}
        onClose={() => setOpen(false)}
      >
        <Stack gap={2}>
          <Text size="sm" weight="medium">
            Date
          </Text>
          <Select defaultValue="90">
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
            <option value="all">All time</option>
          </Select>
        </Stack>
        <Stack gap={2}>
          <Text size="sm" weight="medium">
            Table
          </Text>
          <Select defaultValue="">
            <option value="">Any table</option>
            <option value="t4">Table 4</option>
          </Select>
        </Stack>
      </FilterSheet>
    </>
  )
}

const story: StoryModule = {
  name: 'FilterSheet',
  states: [{ label: 'open the filter sheet', render: () => <Demo /> }],
}

export default story
