import { useState } from 'react'
import { WaiterTabBar } from './waiter-tab-bar'
import { Bell, Receipt, LayoutDashboard, Settings } from '@icons'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const TABS = [
  { id: 'calls', label: 'Calls', icon: <Bell size={22} />, badge: 3 },
  { id: 'tables', label: 'Tables', icon: <LayoutDashboard size={22} /> },
  { id: 'orders', label: 'Orders', icon: <Receipt size={22} />, badge: 128 },
  { id: 'me', label: 'Me', icon: <Settings size={22} /> },
]

function Demo() {
  const [active, setActive] = useState('calls')
  return (
    <Box border="border" radius="card" w="full" maxW="sm" className="overflow-hidden">
      <WaiterTabBar tabs={TABS} activeTab={active} onTabChange={setActive} />
    </Box>
  )
}

const story: StoryModule = {
  name: 'WaiterTabBar',
  states: [{ label: 'interactive (with badges)', render: () => <Demo /> }],
}

export default story
