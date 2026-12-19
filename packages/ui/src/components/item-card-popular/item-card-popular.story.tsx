import { ItemCardPopular } from './item-card-popular'
import { Grid } from '../../primitives/layout/grid/grid'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'ItemCardPopular',
  states: [
    {
      label: 'placeholder · with prep time',
      render: () => (
        <Box maxW="md">
          <Grid cols={2} gap={3}>
            <ItemCardPopular name="Suya Platter" price="₦4,500" prepTime="15 min" />
            <ItemCardPopular name="Jollof Rice" price="₦2,500" />
          </Grid>
        </Box>
      ),
    },
  ],
}

export default story
