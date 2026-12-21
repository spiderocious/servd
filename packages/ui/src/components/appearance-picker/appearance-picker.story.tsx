import { useState } from 'react'
import { AppearancePicker } from './appearance-picker'
import type { AppearanceChoice } from './appearance-picker'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo({ header }: { header: 'sheet' | 'none' }) {
  const [value, setValue] = useState<AppearanceChoice>('light')
  return (
    <Box bg="panel" border="border" radius="card" p={4} w="full" maxW="sm">
      <AppearancePicker value={value} onChange={setValue} header={header} onClose={() => {}} />
    </Box>
  )
}

const story: StoryModule = {
  name: 'AppearancePicker',
  states: [
    { label: 'sheet (mobile)', render: () => <Demo header="sheet" /> },
    { label: 'popover (desktop, rows only)', render: () => <Demo header="none" /> },
  ],
}

export default story
