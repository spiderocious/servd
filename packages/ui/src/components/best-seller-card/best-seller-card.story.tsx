import { BestSellerCard } from './best-seller-card'
import { Stack } from '../../primitives/layout/stack/stack'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'BestSellerCard',
  states: [
    {
      label: 'Ranked list',
      render: () => (
        <Box maxW="sm">
          <Stack gap={2}>
            <BestSellerCard rank={1} itemName="Jollof rice" category="Rice" gross="₦184,000" orderCount={212} />
            <BestSellerCard rank={2} itemName="Pepper soup" category="Soups" gross="₦121,500" orderCount={98} />
            <BestSellerCard rank={3} itemName="Suya platter" category="Grills" gross="₦96,200" orderCount={74} />
          </Stack>
        </Box>
      ),
    },
  ],
}

export default story
