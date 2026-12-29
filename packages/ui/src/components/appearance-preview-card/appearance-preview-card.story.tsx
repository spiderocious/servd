import { useState } from 'react'
import { AppearancePreviewCard, type AppearancePreviewMode } from './appearance-preview-card'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [value, setValue] = useState<AppearancePreviewMode>('light')
  return (
    <Box maxW="lg">
      <div role="radiogroup" aria-label="Appearance" className="flex gap-3">
        <AppearancePreviewCard mode="light" label="Light mode" selected={value === 'light'} onClick={() => setValue('light')} />
        <AppearancePreviewCard mode="system" label="System mode" selected={value === 'system'} onClick={() => setValue('system')} />
        <AppearancePreviewCard mode="dark" label="Dark mode" selected={value === 'dark'} onClick={() => setValue('dark')} />
      </div>
    </Box>
  )
}

const story: StoryModule = {
  name: 'AppearancePreviewCard',
  states: [{ label: 'Theme picker (interactive)', render: () => <Demo /> }],
}

export default story
