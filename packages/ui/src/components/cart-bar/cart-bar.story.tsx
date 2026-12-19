import { CartBar } from './cart-bar'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'CartBar',
  states: [
    {
      // CartBar is position:fixed; the relative wrapper + !absolute override keeps it inside the
      // preview card instead of pinning it to the viewport.
      label: 'single / plural',
      render: () => (
        <div className="relative h-40 w-full max-w-md overflow-hidden rounded-card border border-border bg-page">
          <CartBar orderCount={1} className="!absolute" onView={() => {}} onEdit={() => {}} onCheckout={() => {}} />
        </div>
      ),
    },
    {
      label: 'plural',
      render: () => (
        <div className="relative h-40 w-full max-w-md overflow-hidden rounded-card border border-border bg-page">
          <CartBar orderCount={3} className="!absolute" onView={() => {}} onEdit={() => {}} onCheckout={() => {}} />
        </div>
      ),
    },
  ],
}

export default story
