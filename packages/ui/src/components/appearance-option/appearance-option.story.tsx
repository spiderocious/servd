import { useState } from 'react'
import { AppearanceOption } from './appearance-option'
import { Sun, Moon, Monitor } from '@icons'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const OPTS = [
  { id: 'light', label: 'Light', description: 'Bright and clear', icon: <Sun size={20} /> },
  { id: 'dark', label: 'Dark', description: 'Easier in a dim room', icon: <Moon size={20} /> },
  { id: 'system', label: 'System', description: 'Match my device', icon: <Monitor size={20} /> },
]

function Demo() {
  const [value, setValue] = useState('light')
  return (
    <Box maxW="sm">
      <div role="radiogroup" aria-label="Appearance" className="flex flex-col gap-2">
        {OPTS.map((o) => (
          <AppearanceOption
            key={o.id}
            icon={o.icon}
            label={o.label}
            description={o.description}
            selected={value === o.id}
            onClick={() => setValue(o.id)}
          />
        ))}
      </div>
    </Box>
  )
}

const story: StoryModule = {
  name: 'AppearanceOption',
  states: [{ label: 'Radio group (interactive)', render: () => <Demo /> }],
}

export default story
