import { Center } from './center'
import { Box } from '../box/box'
import type { StoryModule } from '../../../_preview/story-types'

const story: StoryModule = {
  name: 'Center',
  states: [
    {
      label: 'Centered content in a tall panel',
      render: () => (
        <Box bg="panel" border="border" radius="card" w="full" h="screen" style={{ maxHeight: 160 }}>
          <Center as="div">
            <Box bg="brand" color="text-on-dark" px={4} py={2} radius="pill">
              Centered
            </Box>
          </Center>
        </Box>
      ),
    },
    {
      label: 'inline',
      render: () => (
        <Center inline>
          <Box bg="brand-muted" color="text" px={3} py={1} radius="input">inline-grid</Box>
        </Center>
      ),
    },
  ],
}

export default story
