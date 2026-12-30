import { PageCamera } from './page-camera'
import type { StoryModule } from '../../_preview/story-types'

// The camera needs a real device + permission; the story shows the unavailable path (no camera in the gallery).
const story: StoryModule = {
  name: 'PageCamera',
  states: [
    {
      label: 'Camera (needs a device camera; falls back via onUnavailable)',
      render: () => <div style={{ height: 200, display: 'grid', placeItems: 'center' }}>Open on a phone to try the camera.</div>,
    },
  ],
}
export default story
export { PageCamera }
