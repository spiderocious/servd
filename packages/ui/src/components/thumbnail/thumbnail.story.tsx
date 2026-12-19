import { Thumbnail } from './thumbnail'
import { Row } from '../../primitives/layout/row/row'
import type { StoryModule } from '../../_preview/story-types'
import { BowlLine } from '../../icons'

const story: StoryModule = {
  name: 'Thumbnail',
  states: [
    {
      label: 'Sizes (sm / md / lg) — placeholder',
      render: () => (
        <Row gap={4} align="center">
          <Thumbnail size="sm" />
          <Thumbnail size="md" />
          <Thumbnail size="lg" />
        </Row>
      ),
    },
    {
      label: 'Custom placeholder (bowl, for a dish)',
      render: () => (
        <Row gap={4} align="center">
          <Thumbnail placeholder={<BowlLine size={18} />} />
          <Thumbnail size="lg" placeholder={<BowlLine size={24} />} />
        </Row>
      ),
    },
    {
      label: 'Photo + load-failure fallback',
      render: () => (
        <Row gap={4} align="center">
          <Thumbnail size="lg" src="https://picsum.photos/seed/suya/120" alt="Beef suya" />
          <Thumbnail size="lg" src="https://invalid.example/missing.jpg" alt="Broken" />
        </Row>
      ),
    },
  ],
}

export default story
