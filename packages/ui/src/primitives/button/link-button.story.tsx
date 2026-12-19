import { LinkButton } from './link-button'
import { ArrowRight } from '@icons'
import type { StoryModule } from '../../_preview/story-types'

// Hrefs are '#' here so the preview doesn't navigate away; real screens pass ROUTES values.
const story: StoryModule = {
  name: 'LinkButton',
  states: [
    {
      label: 'Variants (renders <a>, looks like Button)',
      render: () => (
        <>
          <LinkButton href="#" variant="primary">Primary link</LinkButton>
          <LinkButton href="#" variant="secondary">Secondary link</LinkButton>
          <LinkButton href="#" variant="ghost">Ghost link</LinkButton>
        </>
      ),
    },
    {
      label: 'Weight + icon',
      render: () => (
        <>
          <LinkButton href="#" weight="medium" variant="secondary">Medium pill link</LinkButton>
          <LinkButton href="#" rightIcon={<ArrowRight size={16} />}>View reports</LinkButton>
        </>
      ),
    },
    {
      label: 'Disabled (no href, aria-disabled, pointer-events-none)',
      render: () => (
        <>
          <LinkButton href="#" disabled>Disabled</LinkButton>
          <LinkButton href="#" variant="secondary" disabled>Disabled</LinkButton>
        </>
      ),
    },
  ],
}

export default story
