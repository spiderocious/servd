import { MetricTile } from './metric-tile'
import { Grid } from '../../primitives/layout/grid/grid'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'MetricTile',
  states: [
    {
      label: 'label/value — the Customer detail header tiles',
      render: () => (
        <Grid cols={{ base: 1, md: 2, lg: 4 }} gap={4}>
          <MetricTile label="Visits" value="6" />
          <MetricTile label="Total spent" value="₦48,500" />
          <MetricTile label="Average order" value="₦8,083" />
          <MetricTile label="Last order" value="Today, 2:14 PM" />
        </Grid>
      ),
    },
    {
      label: 'loading — shape-matched skeleton in the real tile shell',
      render: () => (
        <Grid cols={{ base: 1, md: 2, lg: 4 }} gap={4}>
          <MetricTile label="" value="" loading />
          <MetricTile label="" value="" loading />
          <MetricTile label="" value="" loading />
          <MetricTile label="" value="" loading />
        </Grid>
      ),
    },
  ],
}

export default story
