import { useState } from 'react'
import { ImageCropper } from './image-cropper'
import { Button } from '../../primitives/button'
import { Box } from '../../primitives/layout/box/box'
import { Row } from '../../primitives/layout/row/row'
import { Stack } from '../../primitives/layout/stack/stack'
import { Text } from '../../primitives/text/text'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [open, setOpen] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  return (
    <Stack gap={3}>
      <Row gap={3} align="center">
        <Box
          radius="card"
          style={{
            width: 64,
            height: 64,
            overflow: 'hidden',
            background: 'var(--color-brand)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {preview ? (
            <img src={preview} alt="Cropped logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <Text size="2xl" weight="medium" tone="text-on-dark">
              R
            </Text>
          )}
        </Box>
        <Button variant="secondary" onClick={() => setOpen(true)}>
          {preview ? 'Replace' : 'Upload new'}
        </Button>
      </Row>
      <Text size="sm" tone="text-muted">
        Opens the cropper; the cropped square is shown as the preview (no upload in the gallery).
      </Text>
      <ImageCropper
        open={open}
        onClose={() => setOpen(false)}
        onCropped={(file) => {
          setPreview(URL.createObjectURL(file))
          setOpen(false)
        }}
      />
    </Stack>
  )
}

const story: StoryModule = {
  name: 'ImageCropper',
  states: [{ label: 'Logo cropper (pick → zoom/pan → square crop)', render: () => <Demo /> }],
}

export default story
