import { DishCard } from './dish-card'
import { Grid } from '../../primitives/layout/grid/grid'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'DishCard',
  states: [
    {
      label: 'No photo / discounted / sold out',
      render: () => (
        <Grid cols={{ base: 2, md: 4 }} gap={4}>
          <DishCard name="Catfish peppersoup" price="₦11,546.21" prepTime="Ready in 5 mins" />
          <DishCard name="Cow peppersoup" price="₦89,000" originalPrice="₦189,000" />
          <DishCard name="Goat meat peppersoup" price="₦11,546.21" soldOut />
        </Grid>
      ),
    },
  ],
}

export default story
