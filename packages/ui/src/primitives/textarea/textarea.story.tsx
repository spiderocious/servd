import { Textarea } from './textarea'
import { Box } from '../layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'Textarea',
  states: [
    {
      label: 'Default',
      render: () => (
        <Box maxW="sm" w="full">
          <Textarea id="ta-default" placeholder="Any dietary requirements?" rows={3} />
        </Box>
      ),
    },
    {
      label: 'Error',
      render: () => (
        <Box maxW="sm" w="full">
          <Textarea id="ta-err" rows={3} defaultValue="Too short" error="Please add more detail" />
        </Box>
      ),
    },
    {
      label: 'Disabled',
      render: () => (
        <Box maxW="sm" w="full">
          <Textarea id="ta-dis" placeholder="Disabled" rows={3} disabled />
        </Box>
      ),
    },
  ],
}

export default story
