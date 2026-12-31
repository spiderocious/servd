import { ChipButton } from './chip-button'
import { Row } from '../../primitives/layout/row/row'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'ChipButton',
  states: [
    {
      label: 'default · danger — the Customer detail header chips',
      render: () => (
        <Row gap={2}>
          <ChipButton>Copy number</ChipButton>
          <ChipButton tone="danger">Delete customer</ChipButton>
        </Row>
      ),
    },
    {
      label: 'disabled',
      render: () => (
        <Row gap={2}>
          <ChipButton disabled>Copy number</ChipButton>
          <ChipButton tone="danger" disabled>
            Delete customer
          </ChipButton>
        </Row>
      ),
    },
  ],
}

export default story
