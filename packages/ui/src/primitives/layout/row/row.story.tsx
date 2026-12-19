import { Row } from './row'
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
  name: 'Row',
  states: [
    {
      label: 'gap=2 (icon + label pattern)',
      render: () => (
        <Row gap={2}>
          <Cell>◷</Cell>
          <Cell>Label</Cell>
        </Row>
      ),
    },
    {
      label: 'justify=between (header + actions)',
      render: () => (
        <Box bg="panel" border="border" radius="card" p={4} w="full">
          <Row justify="between">
            <Cell>Title</Cell>
            <Row gap={2}>
              <Cell>Edit</Cell>
              <Cell>Delete</Cell>
            </Row>
          </Row>
        </Box>
      ),
    },
    {
      label: 'align=baseline',
      render: () => (
        <Row gap={2} align="baseline">
          <Box color="text">₦</Box>
          <Box color="text" style={{ fontSize: 28 }}>4,500</Box>
          <Box color="text-muted">/ month</Box>
        </Row>
      ),
    },
  ],
}

export default story
