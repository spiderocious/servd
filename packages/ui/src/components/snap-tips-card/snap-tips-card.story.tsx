import { SnapTipsCard } from './snap-tips-card'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'SnapTipsCard',
  states: [
    {
      label: 'Default',
      render: () => (
        <div style={{ width: 380 }}>
          <SnapTipsCard
            tips={[
              'Lay the menu flat in good light, with no glare',
              'One page per photo, with every price in the shot',
              'Up to 10 photos or PDFs, 10 MB each (JPG, PNG, HEIC, PDF)',
              'We only read the menu. Anything else in the photo is ignored',
            ]}
          />
        </div>
      ),
    },
  ],
}

export default story
