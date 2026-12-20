import { MetricCard } from './metric-card'
import { Grid } from '../../primitives/layout/grid/grid'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'MetricCard',
  states: [
    {
      label: 'Finance stats',
      render: () => (
        <Grid cols={2} gap={3}>
          <MetricCard
            label="Total sales"
            value="₦5,240,250"
            help="What guests paid, incl. VAT and service"
            delta="12.4%"
            deltaDirection="up"
            deltaLabel="vs prev. week"
            meta="What guests paid, incl. VAT and service"
          />
          <MetricCard
            label="Taxes collected"
            value="₦349,350"
            delta="2.1%"
            deltaDirection="down"
            deltaLabel="vs prev. week"
            meta="VAT at 7.5% on net sales"
          />
        </Grid>
      ),
    },
    {
      label: 'loading — shape-matched skeleton in the real card shell',
      render: () => (
        <Grid cols={2} gap={3}>
          <MetricCard label="" value="" loading />
          <MetricCard label="" value="" loading />
          <MetricCard label="" value="" loading />
          <MetricCard label="" value="" loading />
        </Grid>
      ),
    },
  ],
}

export default story
