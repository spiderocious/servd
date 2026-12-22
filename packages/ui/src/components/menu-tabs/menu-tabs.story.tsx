import { useState } from 'react'
import { MenuTabs } from './menu-tabs'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [id, setId] = useState('lunch')
  return (
    <MenuTabs
      menus={[{ id: 'lunch', name: 'Lunch Specials' }, { id: 'drinks', name: 'Drinks' }, { id: 'desserts', name: 'Desserts' }]}
      activeId={id}
      onSelect={setId}
      hint={id === 'lunch' ? 'Mon to Fri · 11am to 4pm' : undefined}
    />
  )
}

const story: StoryModule = { name: 'MenuTabs', states: [{ label: 'Three menus, lunch has a schedule', render: () => <Demo /> }] }
export default story
