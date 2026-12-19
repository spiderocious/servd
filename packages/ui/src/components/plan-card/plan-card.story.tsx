import { PlanCard } from './plan-card'
import { Row } from '../../primitives/layout/row/row'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'PlanCard',
  states: [
    {
      label: 'default · highlighted · selected',
      render: () => (
        <Box maxW="lg">
          <Row gap={4} align="stretch">
            <PlanCard
              name="Starter"
              price="₦0"
              period="/ month"
              tagline="For a single location finding its feet."
              features={['1 location', 'Up to 3 staff', 'QR menu']}
              onSelect={() => {}}
            />
            <PlanCard
              name="Growth"
              price="₦18,000"
              period="/ month"
              tag="Popular"
              tagline="For busy restaurants that need more hands."
              features={['3 locations', 'Unlimited staff', 'Kitchen display', 'Reports']}
              highlighted
              onSelect={() => {}}
            />
            <PlanCard
              name="Scale"
              price="₦40,000"
              period="/ month"
              tagline="For multi-branch operations."
              features={['Unlimited locations', 'Priority support', 'API access']}
              selected
              onSelect={() => {}}
            />
          </Row>
        </Box>
      ),
    },
  ],
}

export default story
