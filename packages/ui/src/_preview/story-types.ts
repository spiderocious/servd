import type { ReactNode } from 'react'

/** One named state of a component, rendered as a row in the preview gallery. */
export interface StoryState {
  label: string
  render: () => ReactNode
}

/** A component's story: what the preview app renders for it. Default-export one per *.story.tsx. */
export interface StoryModule {
  /** Must match the `name:` in the component's *.context.md. */
  name: string
  states: StoryState[]
}
