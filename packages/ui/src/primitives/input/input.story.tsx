import { Input } from './input'
import { Box } from '../layout/box/box'
import { Stack } from '../layout/stack/stack'
import { Search } from '@icons'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'Input',
  states: [
    {
      label: 'Default / placeholder',
      render: () => (
        <Box maxW="sm" w="full">
          <Input id="s-default" placeholder="admin@restaurant.ng" />
        </Box>
      ),
    },
    {
      label: 'With left element (icon)',
      render: () => (
        <Box maxW="sm" w="full">
          <Input id="s-left" placeholder="Search" leftElement={<Search size={16} aria-hidden="true" />} />
        </Box>
      ),
    },
    {
      label: 'Error',
      render: () => (
        <Box maxW="sm" w="full">
          <Input id="s-err" type="email" defaultValue="bad-email" error="Invalid email address" />
        </Box>
      ),
    },
    {
      label: 'Disabled',
      render: () => (
        <Box maxW="sm" w="full">
          <Input id="s-dis" placeholder="Disabled" disabled />
        </Box>
      ),
    },
    {
      label: 'Types',
      render: () => (
        <Stack gap={3}>
          <Input id="s-pw" type="password" placeholder="Password" />
          <Input id="s-num" type="number" placeholder="Quantity" />
        </Stack>
      ),
    },
  ],
}

export default story
