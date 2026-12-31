import { EmptyPanel } from './empty-panel'
import { Button } from '../../primitives/button/button'
import type { StoryModule } from '../../_preview/story-types'

/** A stand-in illustration for the story (real features pass their own). */
function DemoIllustration() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="56" height="56" rx="16" fill="#e8edfb" />
      <circle cx="24" cy="23" r="6" stroke="#1e3a8a" strokeWidth="2.2" />
      <path d="M13 39C14.6 34 18.8 31 24 31C29.2 31 33.4 34 35 39" stroke="#1e3a8a" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

const story: StoryModule = {
  name: 'EmptyPanel',
  states: [
    {
      label: 'first-run empty — the Customers page before any guest shared details',
      render: () => (
        <EmptyPanel
          illustration={<DemoIllustration />}
          title="No customer details yet"
          message="Customers show up here once you ask guests for their name and phone number when they order. Turn on “Ask for guest details” for any table in Tables & QR. Guests see why you’re asking before they share."
          action={<Button weight="medium">Go to Tables &amp; QR</Button>}
          footnote="You can turn it off again at any time. Saved details stay until you delete them."
        />
      ),
    },
    {
      label: 'without a footnote',
      render: () => (
        <EmptyPanel
          illustration={<DemoIllustration />}
          title="Nothing here yet"
          message="This is the simplest form — an illustration, a title, a line of guidance and a call to action."
          action={<Button weight="medium">Get started</Button>}
        />
      ),
    },
  ],
}

export default story
