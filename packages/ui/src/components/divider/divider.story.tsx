import { Divider } from './divider'
import { Stack } from '../../primitives/layout/stack/stack'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'Divider',
  states: [
    {
      label: 'Horizontal / labelled / vertical',
      render: () => (
        <Box maxW="md">
          <Stack gap={4}>
            <p className="text-sm text-text">Section one</p>
            <Divider />
            <p className="text-sm text-text">Section two</p>
            <Divider label="OR" />
            <div className="flex h-[24px] items-center gap-[12px]">
              <span className="text-sm text-text">Left</span>
              <Divider orientation="vertical" />
              <span className="text-sm text-text">Right</span>
            </div>
          </Stack>
        </Box>
      ),
    },
  ],
}

export default story
