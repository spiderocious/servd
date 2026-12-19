import { DeltaChip } from './delta-chip'
import { StatCard } from '../stat-card/stat-card'
import { Row } from '../../primitives/layout/row/row'
import { Grid } from '../../primitives/layout/grid/grid'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'DeltaChip',
  states: [
    {
      label: 'Standalone — positive / negative / flat / cost (up-bad)',
      render: () => (
        <Row gap={3} align="center">
          <DeltaChip value={12} />
          <DeltaChip value={-8} />
          <DeltaChip value={0} />
          <DeltaChip value={15} polarity="up-bad" />
        </Row>
      ),
    },
    {
      label: 'Composed in StatCard via deltaSlot',
      render: () => (
        <Grid cols={{ base: 1, md: 2 }} gap={4}>
          <StatCard label="Gross sales" value="₦412,000" deltaSlot={<DeltaChip value={12} />} meta="vs. prev. period" />
          <StatCard label="Refunds" value="₦18,400" deltaSlot={<DeltaChip value={6} polarity="up-bad" />} meta="vs. prev. period" />
        </Grid>
      ),
    },
  ],
}

export default story
