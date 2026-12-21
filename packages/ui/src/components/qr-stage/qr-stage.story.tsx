import { QrStage } from './qr-stage'
import { Box } from '../../primitives/layout/box/box'
import { Stack } from '../../primitives/layout/stack/stack'
import type { StoryModule } from '../../_preview/story-types'
import type { QrFrame } from '../qr-art/qr-card-svg'

const FRAMES: QrFrame[] = ['card', 'none', 'tent', 'sticker']

const story: StoryModule = {
  name: 'QrStage',
  states: [
    {
      label: 'Frames',
      render: () => (
        <Box style={{ width: 420 }}>
          <Stack gap={4}>
            {FRAMES.map((frame) => (
              <QrStage
                key={frame}
                value="https://getservd.io/m/peppersoup-t08"
                colour={frame === 'sticker' ? '#157F3D' : '#1E3A8A'}
                logo
                frame={frame}
                cta="Scan to order & pay"
                caption="Table 8"
                link="getservd.io/m/peppersoup-t08"
                onEdit={() => {}}
              />
            ))}
          </Stack>
        </Box>
      ),
    },
  ],
}

export default story
