import { ServdWordmark } from './servd-wordmark'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'ServdWordmark',
  states: [
    {
      label: 'Lockup',
      render: () => (
        <>
          <ServdWordmark height={20} title="Servd" />
          <ServdWordmark height={24} title="Servd" />
          <ServdWordmark height={32} title="Servd" />
        </>
      ),
    },
  ],
}

export default story
