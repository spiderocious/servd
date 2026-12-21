import { useState } from 'react'
import { OptionTiles } from './option-tiles'
import { Box } from '../layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

type Frame = 'none' | 'card' | 'tent' | 'sticker'

function Demo() {
  const [v, setV] = useState<Frame>('card')
  return (
    <Box style={{ width: 420 }}>
      <OptionTiles<Frame>
        label="Frame"
        value={v}
        onChange={setV}
        options={[
          { value: 'none', label: 'None' },
          { value: 'card', label: 'Card' },
          { value: 'tent', label: 'Table tent' },
          { value: 'sticker', label: 'Sticker' },
        ]}
      />
    </Box>
  )
}

const story: StoryModule = { name: 'OptionTiles', states: [{ label: 'Frame options', render: () => <Demo /> }] }

export default story
