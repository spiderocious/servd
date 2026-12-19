import { NavItem } from './nav-item'
import { Home, Receipt, Bell, Settings } from '@icons'
import { Stack } from '../../primitives/layout/stack/stack'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'NavItem',
  states: [
    {
      label: 'Expanded rail',
      render: () => (
        <Box bg="panel" radius="card" p="sm" w="full" maxW="xs">
          <Stack gap="2xs">
            <NavItem icon={<Home />} label="Dashboard" state="active" />
            <NavItem icon={<Receipt />} label="Orders" badge={3} hasSubnav />
            <NavItem icon={<Bell />} label="Calls" badge={128} />
            <NavItem icon={<Settings />} label="Settings" />
          </Stack>
        </Box>
      ),
    },
    {
      label: 'Collapsed rail',
      render: () => (
        <Box bg="panel" radius="card" p="sm">
          <Stack gap="2xs">
            <NavItem icon={<Home />} label="Dashboard" state="active" collapsed />
            <NavItem icon={<Receipt />} label="Orders" badge={3} collapsed />
            <NavItem icon={<Bell />} label="Calls" collapsed />
          </Stack>
        </Box>
      ),
    },
  ],
}

export default story
