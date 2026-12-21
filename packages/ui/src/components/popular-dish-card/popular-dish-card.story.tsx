import { PopularDishCard } from './popular-dish-card'
import { Grid } from '../../primitives/layout/grid/grid'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'PopularDishCard',
  states: [
    {
      label: 'With and without photo, sold out',
      render: () => (
        <Grid cols={{ base: 1, md: 3 }} gap={4}>
          <PopularDishCard name="Catfish peppersoup" price="₦11,546.21" prepTime="Ready in 5 mins" />
          <PopularDishCard name="Ishiro fusion bowl (timbre)" price="₦7,500.00" prepTime="20 minutes" />
          <PopularDishCard name="Goat meat peppersoup" price="₦11,546.21" soldOut />
        </Grid>
      ),
    },
  ],
}

export default story
