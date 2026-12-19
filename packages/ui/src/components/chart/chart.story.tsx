import { Chart } from './chart'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const week = [
  { label: 'Mon', value: 42000 },
  { label: 'Tue', value: 38000 },
  { label: 'Wed', value: 51000 },
  { label: 'Thu', value: 47000 },
  { label: 'Fri', value: 68000 },
  { label: 'Sat', value: 91000 },
  { label: 'Sun', value: 55000 },
]

const hours = [
  { label: '9a', value: 3 },
  { label: '11a', value: 8 },
  { label: '1p', value: 22 },
  { label: '3p', value: 12 },
  { label: '5p', value: 9 },
  { label: '7p', value: 28 },
  { label: '9p', value: 15 },
]

const naira = (v: number) => `₦${(v / 1000).toFixed(0)}k`

const story: StoryModule = {
  name: 'Chart',
  states: [
    {
      label: 'Bar — gross sales, Saturday highlighted',
      render: () => (
        <Box maxW="xl">
          <Chart type="bar" data={week} highlightIndex={5} yAxis formatValue={naira} label="Gross sales this week" />
        </Box>
      ),
    },
    {
      label: 'Line — orders by hour',
      render: () => (
        <Box maxW="xl">
          <Chart type="line" data={hours} label="Orders by hour" />
        </Box>
      ),
    },
    {
      label: 'Area — orders by hour',
      render: () => (
        <Box maxW="xl">
          <Chart type="area" data={hours} label="Orders by hour" />
        </Box>
      ),
    },
    {
      label: 'Donut — how guests paid',
      render: () => (
        <Chart
          type="donut"
          data={[
            { label: 'Card', value: 62 },
            { label: 'Transfer', value: 28 },
            { label: 'Cash', value: 10 },
          ]}
          centerLabel="100%"
          centerSub="paid"
          formatValue={(v) => `${v}%`}
          label="How guests paid"
        />
      ),
    },
  ],
}

export default story
