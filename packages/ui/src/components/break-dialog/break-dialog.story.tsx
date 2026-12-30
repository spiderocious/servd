import { BreakDialog } from './break-dialog'
import type { StoryModule } from '../../_preview/story-types'

const noop = (): void => undefined
const covers = [
  { id: 'u1', name: 'Amaka Obi', meta: 'Main hall · 2 tables · available' },
  { id: 'u2', name: 'Chidi Eze', meta: 'Terrace · 3 tables · available' },
]

const story: StoryModule = {
  name: 'BreakDialog',
  states: [
    { label: 'Default', render: () => <BreakDialog open onClose={noop} onStart={noop} covers={covers} /> },
    { label: 'No colleagues on shift', render: () => <BreakDialog open onClose={noop} onStart={noop} covers={[]} /> },
  ],
}

export default story
