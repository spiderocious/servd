import { FilterButton } from './filter-button'
import { Row } from '../../primitives/layout/row/row'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'FilterButton',
  states: [
    {
      label: 'default / open / applied',
      render: () => (
        <Row gap={3}>
          <FilterButton state="default" />
          <FilterButton state="open" />
          <FilterButton state="applied" count={3} />
        </Row>
      ),
    },
  ],
}

export default story
