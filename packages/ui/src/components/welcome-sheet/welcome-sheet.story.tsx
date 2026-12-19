import { WelcomeSheet } from './welcome-sheet'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'WelcomeSheet',
  states: [
    {
      label: 'with location',
      render: () => (
        <Box maxW="xs">
          <WelcomeSheet
            restaurantName="Jollof House"
            locationName="Here"
            locationAddress="12 Admiralty Way, Lekki Phase 1, Lagos"
            onContinue={() => {}}
          />
        </Box>
      ),
    },
    {
      label: 'no location',
      render: () => (
        <Box maxW="xs">
          <WelcomeSheet restaurantName="Jollof House" onContinue={() => {}} />
        </Box>
      ),
    },
  ],
}

export default story
