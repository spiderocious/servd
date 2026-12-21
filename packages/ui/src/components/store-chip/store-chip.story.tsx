import { StoreChip } from './store-chip'
import { Row } from '../../primitives/layout/row/row'
import type { StoryModule } from '../../_preview/story-types'
import { Medal, Utensils, ChevronDown } from '../../icons'

const story: StoryModule = {
  name: 'StoreChip',
  states: [
    {
      label: 'Desktop (md) — active / idle / with icon / More',
      render: () => (
        <Row gap={2}>
          <StoreChip label="Popular" active icon={<Medal size={16} />} />
          <StoreChip label="Peppersoups" icon={<Utensils size={16} />} />
          <StoreChip label="Beans" />
          <StoreChip label="More" trailingIcon={<ChevronDown size={16} />} />
        </Row>
      ),
    },
    {
      label: 'Phone (sm)',
      render: () => (
        <Row gap={2}>
          <StoreChip size="sm" label="Popular" active />
          <StoreChip size="sm" label="Peppersoup" />
          <StoreChip size="sm" label="Villa specials" />
        </Row>
      ),
    },
  ],
}

export default story
