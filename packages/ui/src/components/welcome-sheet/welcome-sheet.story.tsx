import { WelcomeSheet } from './welcome-sheet'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'WelcomeSheet',
  states: [
    {
      label: 'With location (fixed overlay — card on desktop, bottom sheet on phone)',
      render: () => <WelcomeSheet restaurantName="The Peppersoup Villa" address="38 Falomo Road, Apapa, Warri" onContinue={() => undefined} />,
    },
    {
      label: 'Without an address',
      render: () => <WelcomeSheet restaurantName="The Peppersoup Villa" onContinue={() => undefined} />,
    },
  ],
}

export default story
