import { ServdMark } from './servd-mark'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'ServdMark',
  states: [
    {
      label: 'Symbol',
      render: () => (
        <>
          <ServdMark size={24} title="Servd" />
          <ServdMark size={36} title="Servd" />
          <ServdMark size={48} title="Servd" />
        </>
      ),
    },
    {
      label: 'Tile (favicon / app icon)',
      render: () => (
        <>
          <ServdMark variant="tile" size={28} title="Servd" />
          <ServdMark variant="tile" size={40} title="Servd" />
          <ServdMark variant="tile" size={64} title="Servd" />
        </>
      ),
    },
  ],
}

export default story
