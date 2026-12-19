import { useState } from 'react'
import { Switch } from './switch'
import { Stack } from '../layout/stack/stack'
import type { StoryModule } from '../../_preview/story-types'

function Demo({ label, startOn = false }: { label?: string; startOn?: boolean }) {
  const [on, setOn] = useState(startOn)
  return label ? (
    <Switch checked={on} onCheckedChange={setOn} id={`sw-${label}`} label={label} />
  ) : (
    <Switch checked={on} onCheckedChange={setOn} aria-label="Toggle" />
  )
}

const story: StoryModule = {
  name: 'Switch',
  states: [
    {
      label: 'Off / On (bare, aria-label)',
      render: () => (
        <Stack gap={3}>
          <Demo startOn={false} />
          <Demo startOn />
        </Stack>
      ),
    },
    {
      label: 'With label',
      render: () => <Demo label="Show on receipts" startOn />,
    },
    {
      label: 'Disabled',
      render: () => (
        <Stack gap={3}>
          <Switch checked={false} onCheckedChange={() => {}} disabled aria-label="Disabled off" />
          <Switch checked onCheckedChange={() => {}} disabled aria-label="Disabled on" />
        </Stack>
      ),
    },
  ],
}

export default story
