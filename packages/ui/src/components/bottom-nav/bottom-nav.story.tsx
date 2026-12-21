import { useState } from 'react'
import { BottomNav } from './bottom-nav'
import type { BottomNavItem } from './bottom-nav'
import { Home, ClipboardList, Utensils, QrCode, MoreVertical } from '@icons'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [active, setActive] = useState('home')
  const items: BottomNavItem[] = [
    { key: 'home', label: 'Home', icon: <Home size={24} />, active: active === 'home', onClick: () => setActive('home') },
    { key: 'orders', label: 'Orders', icon: <ClipboardList size={24} />, badge: 12, active: active === 'orders', onClick: () => setActive('orders') },
    { key: 'menus', label: 'Menus', icon: <Utensils size={24} />, active: active === 'menus', onClick: () => setActive('menus') },
    { key: 'tables', label: 'Tables', icon: <QrCode size={24} />, active: active === 'tables', onClick: () => setActive('tables') },
    { key: 'more', label: 'More', icon: <MoreVertical size={24} />, active: active === 'more', onClick: () => setActive('more') },
  ]
  return (
    <Box border="border" radius="card" w="full" maxW="sm" className="overflow-hidden">
      <BottomNav items={items} />
    </Box>
  )
}

const story: StoryModule = {
  name: 'BottomNav',
  states: [{ label: 'owner (Home · Orders · Menus · Tables · More)', render: () => <Demo /> }],
}

export default story
