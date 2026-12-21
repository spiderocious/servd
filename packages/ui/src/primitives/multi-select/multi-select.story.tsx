import { useState } from 'react'
import { MultiSelect } from './multi-select'
import { Box } from '../layout/box/box'
import { Stack } from '../layout/stack/stack'
import type { StoryModule } from '../../_preview/story-types'

const OPTIONS = [
  { value: 'lunch', label: 'Lunch menu', description: 'Mon to Fri · 11am to 4pm' },
  { value: 'dinner', label: 'Dinner menu', description: 'Every day · 4pm to 11pm' },
  { value: 'drinks', label: 'Drinks & cocktails', description: 'All day' },
  { value: 'brunch', label: 'Weekend brunch', description: 'Sat and Sun · 10am to 2pm · Off' },
]

function Demo({ start, empty = false }: { start: string[]; empty?: boolean }) {
  const [v, setV] = useState(start)
  return <MultiSelect label="Menu groups" options={empty ? [] : OPTIONS} values={v} onChange={setV} placeholder="All menus" />
}

const story: StoryModule = {
  name: 'MultiSelect',
  states: [
    {
      label: 'Selected / none / no options',
      render: () => (
        <Box style={{ width: 420, minHeight: 320 }}>
          <Stack gap={3}>
            <Demo start={['lunch', 'dinner', 'drinks']} />
            <Demo start={[]} />
            <Demo start={[]} empty />
          </Stack>
        </Box>
      ),
    },
  ],
}

export default story
