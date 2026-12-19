import { Spacer } from './spacer'
import { Row } from '../row/row'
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
  name: 'Spacer',
  states: [
    {
      label: 'grow — pushes siblings apart in a Row',
      render: () => (
        <Box bg="panel" border="border" radius="card" p={4} w="full">
          <Row>
            <Cell>Title</Cell>
            <Spacer grow />
            <Cell>Action</Cell>
          </Row>
        </Box>
      ),
    },
    {
      label: 'size=6 — a fixed one-off gap',
      render: () => (
        <Row>
          <Cell>A</Cell>
          <Spacer size={6} />
          <Cell>B</Cell>
        </Row>
      ),
    },
  ],
}

export default story
