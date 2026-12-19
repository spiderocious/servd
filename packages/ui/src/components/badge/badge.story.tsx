import { Badge } from './badge'
import { Row } from '../../primitives/layout/row/row'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'Badge',
  states: [
    {
      label: 'Variants (md)',
      render: () => (
        <Row gap={2} wrap>
          <Badge variant="default">Default</Badge>
          <Badge variant="positive">Paid</Badge>
          <Badge variant="warning">Preparing</Badge>
          <Badge variant="negative">Failed</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="brand">New</Badge>
        </Row>
      ),
    },
    {
      label: 'Small',
      render: () => (
        <Row gap={2} wrap>
          <Badge variant="default" size="sm">Default</Badge>
          <Badge variant="positive" size="sm">Paid</Badge>
          <Badge variant="brand" size="sm">New</Badge>
        </Row>
      ),
    },
  ],
}

export default story
