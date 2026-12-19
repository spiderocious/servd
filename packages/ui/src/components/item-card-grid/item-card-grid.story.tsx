import { ItemCardGrid } from './item-card-grid'
import { Grid } from '../../primitives/layout/grid/grid'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'ItemCardGrid',
  states: [
    {
      label: 'placeholder · discounted · variations',
      render: () => (
        <Box maxW="sm">
          <Grid cols={2} gap={3}>
            <ItemCardGrid name="Jollof rice" price="₦2,500" />
            <ItemCardGrid name="Fried rice" price="₦2,500" originalPrice="₦3,000" />
            <ItemCardGrid name="Pepper soup" price="₦3,200" variationCount={3} />
            <ItemCardGrid name="Suya platter" price="₦4,500" variationCount={2} />
          </Grid>
        </Box>
      ),
    },
  ],
}

export default story
