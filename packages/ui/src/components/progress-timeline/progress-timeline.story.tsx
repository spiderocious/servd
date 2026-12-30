import { ProgressTimeline } from './progress-timeline'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'ProgressTimeline',
  states: [{ label: 'Payout on its way', render: () => <ProgressTimeline steps={[{ title: 'Requested by Adaeze Okafor', detail: 'Today, 6:10 pm', state: 'done' }, { title: 'Processing with your bank', detail: 'Started 6:10 pm', state: 'active' }, { title: 'Paid into your account', detail: "We'll email you when it lands", state: 'pending' }]} /> }],
}
export default story
