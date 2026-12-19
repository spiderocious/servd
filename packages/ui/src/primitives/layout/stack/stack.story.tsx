import { Stack } from './stack'
import { Box } from '../box/box'
import type { StoryModule } from '../../../_preview/story-types'

function Cell({ children }: { children: React.ReactNode }) {
  return (
    <Box bg="brand-muted" color="text" px={4} py={2} radius="input" w="full">
      {children}
    </Box>
  )
}

const story: StoryModule = {
  name: 'Stack',
  states: [
    {
      label: 'gap=4',
      render: () => (
        <Box maxW="sm" w="full">
          <Stack gap={4}>
            <Cell>First</Cell>
            <Cell>Second</Cell>
            <Cell>Third</Cell>
          </Stack>
        </Box>
      ),
    },
    {
      label: 'gap=2, align=center',
      render: () => (
        <Stack gap={2} align="center">
          <Box bg="brand-muted" px={4} py={2} radius="input">narrow</Box>
          <Box bg="brand-muted" px={8} py={2} radius="input">wider item</Box>
        </Stack>
      ),
    },
  ],
}

export default story
