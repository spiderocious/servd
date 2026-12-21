import { QrArt } from './qr-art'
import { Box } from '../../primitives/layout/box/box'
import { Row } from '../../primitives/layout/row/row'
import type { StoryModule } from '../../_preview/story-types'

const URL = 'https://getservd.io/m/peppersoup-t08'

const story: StoryModule = {
  name: 'QrArt',
  states: [
    {
      label: 'Colours, with / without logo',
      render: () => (
        <Row gap={5} align="center">
          <Box bg="panel" radius="card" p={4}>
            <QrArt value={URL} logo />
          </Box>
          <Box bg="panel" radius="card" p={4}>
            <QrArt value={URL} color="#157F3D" />
          </Box>
          <Box bg="panel" radius="card" p={4}>
            <QrArt value={URL} color="#B8230F" logo />
          </Box>
        </Row>
      ),
    },
  ],
}

export default story
