import { useState } from 'react'
import { FileUpload } from './file-upload'
import type { UploadedPreview } from './file-upload'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Demo() {
  const [previews, setPreviews] = useState<UploadedPreview[]>([
    { id: 'seed', url: 'https://picsum.photos/seed/dish/120', caption: 'jollof.jpg' },
  ])
  return (
    <Box maxW="md">
      <FileUpload
        onFiles={(files) =>
          setPreviews((cur) => [
            ...cur,
            ...files.map((f) => ({ id: `${f.name}-${Date.now()}`, url: URL.createObjectURL(f), caption: f.name })),
          ])
        }
        previews={previews}
        onRemove={(id) => setPreviews((cur) => cur.filter((p) => p.id !== id))}
        multiple
        hint="PNG or JPG, up to 5MB"
      />
    </Box>
  )
}

const story: StoryModule = {
  name: 'FileUpload',
  states: [
    { label: 'Drag-drop image zone with previews + remove', render: () => <Demo /> },
    {
      label: 'Capture mode (camera — ai-snap)',
      render: () => (
        <Box maxW="md">
          <FileUpload capture onFiles={() => {}} hint="Point at your menu" />
        </Box>
      ),
    },
  ],
}

export default story
