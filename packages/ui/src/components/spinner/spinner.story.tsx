import { Spinner } from './spinner'
import { Row } from '../../primitives/layout/row/row'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'Spinner',
  states: [
    {
      label: 'Sizes',
      render: () => (
        <Row gap={6}>
          <Spinner size="sm" />
          <Spinner size="md" />
          <Spinner size="lg" />
        </Row>
      ),
    },
  ],
}

export default story
