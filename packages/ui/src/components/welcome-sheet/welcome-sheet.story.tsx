import { WelcomeSheet } from './welcome-sheet'
import type { StoryModule } from '../../_preview/story-types'

const noop = () => undefined

const story: StoryModule = {
  name: 'WelcomeSheet',
  states: [
    {
      label: 'Table + address (fixed overlay — card on desktop/tablet, bottom sheet on phone)',
      render: () => <WelcomeSheet restaurantName="The Peppersoup Villa" tableName="Table 12" address="38 Falomo Road, Apapa, Warri" onContinue={noop} />,
    },
    {
      label: 'Address only (no table label)',
      render: () => <WelcomeSheet restaurantName="The Peppersoup Villa" address="38 Falomo Road, Apapa, Warri" onContinue={noop} />,
    },
    {
      label: 'No location (demo route)',
      render: () => <WelcomeSheet restaurantName="The Peppersoup Villa" onContinue={noop} />,
    },
    {
      label: 'Long restaurant name',
      render: () => <WelcomeSheet restaurantName="Mama Cass Kitchen & Grill House, Victoria Island" tableName="Rooftop terrace 4" address="Plot 1415 Adetokunbo Ademola Street, Victoria Island, Lagos" onContinue={noop} />,
    },
  ],
}

export default story
