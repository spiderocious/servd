import { useState } from 'react'
import { ItemDetailSheet } from './item-detail-sheet'
import { CategoryPill } from '../category-pill/category-pill'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo({ withVariations = false }: { withVariations?: boolean }) {
  const [qty, setQty] = useState(1)
  return (
    <Box maxW="xs">
      <ItemDetailSheet
        name="Smoky Jollof Bowl"
        price="₦6,500"
        quantity={qty}
        onQuantityChange={setQty}
        variations={
          withVariations
            ? [
                { label: 'Protein', required: true },
                { label: 'Extras', required: false },
              ]
            : []
        }
        onAddToCart={() => {}}
        onClose={() => {}}
      >
        <CategoryPill label="Mains" active />
      </ItemDetailSheet>
    </Box>
  )
}

const story: StoryModule = {
  name: 'ItemDetailSheet',
  states: [
    { label: 'no image (placeholder)', render: () => <Demo /> },
    { label: 'with variations', render: () => <Demo withVariations /> },
  ],
}

export default story
