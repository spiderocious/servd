import { Skeleton } from './skeleton'
import { Stack } from '../../primitives/layout/stack/stack'
import { Row } from '../../primitives/layout/row/row'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'Skeleton',
  states: [
    {
      label: 'Text lines (sm) + a block (md)',
      render: () => (
        <Box w="full" maxW="md">
          <Stack gap={3}>
            <Skeleton height={16} width="60%" />
            <Skeleton height={16} width="40%" />
            <Skeleton height={120} rounded="md" />
          </Stack>
        </Box>
      ),
    },
    {
      label: 'Rounding — sm / md / full (circle)',
      render: () => (
        <Row gap={4} align="center">
          <Skeleton height={48} width={120} rounded="sm" />
          <Skeleton height={48} width={120} rounded="md" />
          <Skeleton height={48} width={48} rounded="full" />
        </Row>
      ),
    },
    {
      label: 'Card loading (avatar + lines)',
      render: () => (
        <Box w="full" maxW="sm" p={4} radius="card" border="border" bg="panel">
          <Row gap={3} align="center">
            <Skeleton height={40} width={40} rounded="full" />
            <Stack gap={2} className="flex-1">
              <Skeleton height={14} width="70%" />
              <Skeleton height={12} width="45%" />
            </Stack>
          </Row>
          <Box className="mt-[16px]">
            <Skeleton height={80} rounded="md" />
          </Box>
        </Box>
      ),
    },
  ],
}

export default story
