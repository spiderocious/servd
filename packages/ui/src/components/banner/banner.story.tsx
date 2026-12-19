import { Banner } from './banner'
import { Stack } from '../../primitives/layout/stack/stack'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'Banner',
  states: [
    {
      label: 'Types',
      render: () => (
        <Stack gap={3}>
          <Banner type="info" message="A new menu version is available." />
          <Banner type="positive" message="Your payout was sent successfully." />
          <Banner type="warning" message="Your trial ends in 3 days." />
          <Banner type="negative" message="Last payout failed." />
        </Stack>
      ),
    },
    {
      label: 'With action link',
      render: () => (
        <Banner
          type="warning"
          message="Your trial ends in 3 days."
          linkLabel="Upgrade"
          onLinkClick={() => {}}
        />
      ),
    },
  ],
}

export default story
