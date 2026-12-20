import { StatCard } from './stat-card'
import { Grid } from '../../primitives/layout/grid/grid'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'StatCard',
  states: [
    {
      label: 'label/value · delta up/down · selected · meta',
      render: () => (
        <Grid cols={{ base: 1, md: 2 }} gap={3}>
          <StatCard label="Gross sales" value="₦1,284,500" delta="+12%" deltaDirection="up" />
          <StatCard label="Refunds" value="₦42,000" delta="-4%" deltaDirection="down" />
          <StatCard label="Orders" value="312" meta="Today" selected />
          <StatCard label="Paid orders" value="298" />
        </Grid>
      ),
    },
    {
      label: 'loading — shape-matched skeleton in the real card shell',
      render: () => (
        <Grid cols={{ base: 1, md: 2 }} gap={3}>
          <StatCard label="" value="" loading />
          <StatCard label="" value="" loading />
          <StatCard label="" value="" loading />
          <StatCard label="" value="" loading />
        </Grid>
      ),
    },
  ],
}

export default story
