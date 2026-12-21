import { QrCode } from './qr-code'
import { Row } from '../../primitives/layout/row/row'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const OTPAUTH =
  'otpauth://totp/Servd:owner@servd.app?secret=JBSWY3DPEHPK3PXP&issuer=Servd&algorithm=SHA1&digits=6&period=30'

const story: StoryModule = {
  name: 'QrCode',
  states: [
    {
      label: 'Sizes',
      render: () => (
        <Row gap={6} align="center">
          <Box bg="panel" radius="card" p={3}>
            <QrCode value={OTPAUTH} size={120} />
          </Box>
          <Box bg="panel" radius="card" p={4}>
            <QrCode value={OTPAUTH} size={180} />
          </Box>
        </Row>
      ),
    },
    {
      label: 'Error-correction levels',
      render: () => (
        <Row gap={6} align="center">
          <Box bg="panel" radius="card" p={3}>
            <QrCode value={OTPAUTH} size={140} level="L" />
          </Box>
          <Box bg="panel" radius="card" p={3}>
            <QrCode value={OTPAUTH} size={140} level="H" />
          </Box>
        </Row>
      ),
    },
  ],
}

export default story
