import { Grid } from './grid'
import { Box } from '../box/box'
import type { StoryModule } from '../../../_preview/story-types'

function Cell({ children }: { children: React.ReactNode }) {
  return (
    <Box bg="brand-muted" color="text" p={4} radius="input">
      {children}
    </Box>
  )
}

const story: StoryModule = {
  name: 'Grid',
  states: [
    {
      label: 'Fixed cols=3, gap=3',
      render: () => (
        <Box w="full">
          <Grid cols={3} gap={3}>
            {Array.from({ length: 6 }, (_, i) => (
              <Cell key={i}>{i + 1}</Cell>
            ))}
          </Grid>
        </Box>
      ),
    },
    {
      label: 'Responsive cols={{ base: 1, md: 2, lg: 3 }} (resize to see reflow)',
      render: () => (
        <Box w="full">
          <Grid cols={{ base: 1, md: 2, lg: 3 }} gap={4}>
            {Array.from({ length: 6 }, (_, i) => (
              <Cell key={i}>card {i + 1}</Cell>
            ))}
          </Grid>
        </Box>
      ),
    },
    {
      label: 'cols=2, gap=4',
      render: () => (
        <Box w="full">
          <Grid cols={2} gap={4}>
            <Cell>A</Cell>
            <Cell>B</Cell>
            <Cell>C</Cell>
            <Cell>D</Cell>
          </Grid>
        </Box>
      ),
    },
  ],
}

export default story
