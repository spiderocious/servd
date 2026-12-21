import { useState } from 'react'
import { SplitButton } from './split-button'
import { Download } from '@icons'
import { Box } from '../layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo({ fullWidth = false }: { fullWidth?: boolean }) {
  const [fmt, setFmt] = useState<'PNG' | 'SVG'>('PNG')
  return (
    <Box style={{ width: fullWidth ? 440 : undefined }}>
      <SplitButton
        leftIcon={<Download size={16} />}
        toggleLabel={fmt}
        onClick={() => {}}
        menuLabel="Download format"
        fullWidth={fullWidth}
        items={[
          { label: 'PNG', selected: fmt === 'PNG', onSelect: () => setFmt('PNG') },
          { label: 'SVG', selected: fmt === 'SVG', onSelect: () => setFmt('SVG') },
        ]}
      >
        Download {fmt}
      </SplitButton>
    </Box>
  )
}

const story: StoryModule = {
  name: 'SplitButton',
  states: [
    { label: 'Default', render: () => <Demo /> },
    { label: 'Full width', render: () => <Demo fullWidth /> },
  ],
}

export default story
