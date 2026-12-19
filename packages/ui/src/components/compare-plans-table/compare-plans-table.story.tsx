import { ComparePlansTable } from './compare-plans-table'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const rows = [
  { label: 'Orders per month', starter: true, pro: true, business: true },
  { label: 'Live kitchen display', starter: false, pro: true, business: true },
  { label: 'Waiter calls', starter: false, pro: true, business: true },
  { label: 'Multiple branches', starter: false, pro: false, business: true },
  { label: 'Priority support', starter: false, pro: false, business: true },
]

const story: StoryModule = {
  name: 'ComparePlansTable',
  states: [
    {
      label: 'feature matrix',
      render: () => (
        // The plan columns cap at max-w-[210px]; the table needs ≈900px+ for the label
        // column (flex-1) to breathe. A real pricing screen renders it wide, so fill the canvas.
        <Box w="full" maxW="full">
          <ComparePlansTable rows={rows} />
        </Box>
      ),
    },
  ],
}

export default story
