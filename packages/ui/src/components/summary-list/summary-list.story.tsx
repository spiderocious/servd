import { SummaryList } from './summary-list'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'SummaryList',
  states: [{ label: 'Confirm payout', render: () => <Box maxW="sm"><SummaryList rows={[{ label: 'To', value: 'GTBank •••• 4821' }, { label: 'Account name', value: 'Peppersoup Villa Ltd' }, { label: 'Arrives', value: 'Usually within a few minutes' }]} /></Box> }],
}
export default story
