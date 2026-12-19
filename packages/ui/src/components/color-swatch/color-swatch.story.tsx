import { useState } from 'react'
import { ColorSwatch } from './color-swatch'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const SWATCHES = ['#1e3a8a', '#c4282d', '#157f3d', '#86847f', '#1f1d1a']

function Demo() {
  const [color, setColor] = useState(SWATCHES[0])
  return (
    <Box maxW="sm">
      <ColorSwatch colors={SWATCHES} value={color} onChange={setColor} label="QR brand color" />
      <p className="pt-[12px] text-sm text-text-muted">Selected: {color}</p>
    </Box>
  )
}

const story: StoryModule = {
  name: 'ColorSwatch',
  states: [{ label: 'QR brand-color picker', render: () => <Demo /> }],
}

export default story
