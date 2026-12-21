import { useState } from 'react'
import { PhotoTile } from './photo-tile'
import { Row } from '../../primitives/layout/row/row'
import type { StoryModule } from '../../_preview/story-types'

function Live() {
  const [url, setUrl] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  return (
    <PhotoTile
      value={url}
      uploading={uploading}
      alt="dish"
      onRemove={() => setUrl(null)}
      onFile={async (file) => {
        setUploading(true)
        await new Promise((r) => setTimeout(r, 1200)) // fake upload
        setUrl(URL.createObjectURL(file))
        setUploading(false)
      }}
    />
  )
}

const story: StoryModule = {
  name: 'PhotoTile',
  states: [
    { label: 'Empty', render: () => <PhotoTile onFile={() => undefined} /> },
    {
      label: 'With photo (+ remove)',
      render: () => (
        <PhotoTile
          value="https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=400"
          onFile={() => undefined}
          onRemove={() => undefined}
          alt="Jollof rice"
        />
      ),
    },
    {
      label: 'Uploading',
      render: () => <PhotoTile value="https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=400" uploading onFile={() => undefined} />,
    },
    {
      label: 'Error',
      render: () => <PhotoTile error="Could not upload that photo. Try again." onFile={() => undefined} />,
    },
    { label: 'Live (pick → crop → fake upload)', render: () => <Row gap={4}><Live /></Row> },
  ],
}

export default story
