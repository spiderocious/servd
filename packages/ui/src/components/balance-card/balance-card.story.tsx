import { BalanceCard } from './balance-card'
import { Button } from '../../primitives/button'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'BalanceCard',
  states: [
    { label: 'With action', render: () => <Box maxW="sm"><BalanceCard label="Available to withdraw" value="₦1,284,650" hint="Ready to send to your bank" action={<Button variant="secondary">Request payout</Button>} /></Box> },
    { label: 'No action', render: () => <Box maxW="sm"><BalanceCard label="Available to withdraw" value="₦0" hint="Nothing to withdraw yet" /></Box> },
  ],
}
export default story
