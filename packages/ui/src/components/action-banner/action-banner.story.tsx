import { ActionBanner } from './action-banner'
import { Button } from '../../primitives/button'
import { Box } from '../../primitives/layout/box/box'
import { RefreshCw } from '@icons'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'ActionBanner',
  states: [
    { label: 'Off', render: () => <Box maxW="lg"><ActionBanner icon={<RefreshCw size={18} />} title="Automatic payouts are off" description="Send your available balance to GTBank •••• 4821 every day at 6:00 am, with no request needed." action={<Button variant="secondary">Turn on</Button>} /></Box> },
  ],
}
export default story
