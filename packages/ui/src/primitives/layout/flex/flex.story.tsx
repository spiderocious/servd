import { Flex } from './flex'
import { Box } from '../box/box'
import type { StoryModule } from '../../../_preview/story-types'

function Cell({ children }: { children: React.ReactNode }) {
  return (
    <Box bg="brand-muted" color="text" px={4} py={2} radius="input">
      {children}
    </Box>
  )
}

const story: StoryModule = {
  name: 'Flex',
  states: [
    {
      label: 'Row with gap + align/justify',
      render: () => (
        <Box bg="panel" border="border" radius="card" p={4} w="full">
          <Flex gap={3} align="center" justify="between">
            <Cell>Left</Cell>
            <Cell>Right</Cell>
          </Flex>
        </Box>
      ),
    },
    {
      label: 'Column',
      render: () => (
        <Flex direction="col" gap={2}>
          <Cell>One</Cell>
          <Cell>Two</Cell>
          <Cell>Three</Cell>
        </Flex>
      ),
    },
    {
      label: 'Wrap',
      render: () => (
        <Box maxW="sm">
          <Flex wrap gap={2}>
            {Array.from({ length: 8 }, (_, i) => (
              <Cell key={i}>tag {i + 1}</Cell>
            ))}
          </Flex>
        </Box>
      ),
    },
    {
      label: 'Alignment options (align=center, justify=evenly)',
      render: () => (
        <Box bg="panel" border="border" radius="card" p={4} w="full">
          <Flex gap={2} align="center" justify="evenly">
            <Cell>A</Cell>
            <Cell>B</Cell>
            <Cell>C</Cell>
          </Flex>
        </Box>
      ),
    },
  ],
}

export default story
