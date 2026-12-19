import { useState } from 'react'
import { CategoryPill } from './category-pill'
import { Row } from '../../primitives/layout/row/row'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const CATS = ['Popular', 'Peppersoup', 'Rice', 'Grills', 'Drinks', 'Sides', 'Desserts']

function RowDemo() {
  const [active, setActive] = useState('Popular')
  return (
    <Box maxW="sm">
      <CategoryPill.Row categories={CATS} active={active} onSelect={setActive} />
    </Box>
  )
}

const story: StoryModule = {
  name: 'CategoryPill',
  states: [
    {
      label: 'Single — default / active',
      render: () => (
        <Row gap={3}>
          <CategoryPill label="Peppersoup" />
          <CategoryPill label="Popular" active />
        </Row>
      ),
    },
    {
      label: 'CategoryPill.Row (scrollable, single-select)',
      render: () => <RowDemo />,
    },
  ],
}

export default story
