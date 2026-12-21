import { BrandTile } from './brand-tile'
import { Row } from '../../primitives/layout/row/row'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'BrandTile',
  states: [
    {
      label: 'sizes',
      render: () => (
        <Row gap={3} align="center">
          <BrandTile name="The Peppersoup Villa" size="sm" />
          <BrandTile name="The Peppersoup Villa" size="md" />
          <BrandTile name="The Peppersoup Villa" size="lg" />
        </Row>
      ),
    },
  ],
}

export default story
