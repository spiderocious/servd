import { Button } from './button'
import { X, Plus } from '@icons'
import type { StoryModule } from '../../_preview/story-types'

// A *.story.tsx sits next to a component and renders its documented states for the preview app.
// Convention (foundation): default-export a StoryModule. The gallery globs these automatically,
// so a component appears in the preview the moment it has a story + a context doc.

const story: StoryModule = {
  name: 'Button',
  states: [
    { label: 'Variants', render: () => (
      <>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="ghost">Ghost</Button>
      </>
    ) },
    { label: 'Sizes', render: () => (
      <>
        <Button size="md">Medium</Button>
        <Button size="sm">Small</Button>
      </>
    ) },
    { label: 'Loading', render: () => (
      <>
        <Button loading>Saving</Button>
        <Button variant="secondary" loading>Loading</Button>
      </>
    ) },
    { label: 'Disabled', render: () => (
      <>
        <Button disabled>Disabled</Button>
        <Button variant="secondary" disabled>Disabled</Button>
      </>
    ) },
    { label: 'Full width', render: () => <Button fullWidth>Full width</Button> },
    { label: 'Weight (RFC #4 — absorbs PillButton)', render: () => (
      <>
        <Button weight="semibold">Semibold (default)</Button>
        <Button weight="medium" variant="secondary">Medium (pill)</Button>
        <Button weight="medium">Medium primary</Button>
      </>
    ) },
    { label: 'Icon-only (RFC #4 — absorbs CloseButton; aria-label required)', render: () => (
      <>
        <Button iconOnly aria-label="Close" variant="secondary"><X size={16} /></Button>
        <Button iconOnly aria-label="Add" variant="primary"><Plus size={16} /></Button>
        <Button iconOnly aria-label="Close" size="sm" variant="ghost"><X size={14} /></Button>
      </>
    ) },
  ],
}

export default story
