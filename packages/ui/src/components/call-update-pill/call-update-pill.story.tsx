import { CallUpdatePill } from './call-update-pill'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'CallUpdatePill',
  states: [{ label: 'On the way (fixed to the bottom)', render: () => <CallUpdatePill label="Tunde is on the way · 01:24" onClick={() => undefined} /> }],
}
export default story
