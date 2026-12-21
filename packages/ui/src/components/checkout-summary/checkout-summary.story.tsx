import { CheckoutSummary } from './checkout-summary'
import type { StoryModule } from '../../_preview/story-types'

const story: StoryModule = {
  name: 'CheckoutSummary',
  states: [
    {
      label: 'Three lines (fixed full-screen overlay)',
      render: () => (
        <CheckoutSummary
          lines={[
            { key: 'a', name: 'Umami flavour', options: 'Red, Blue, 12”', price: '₦43,580.77', qty: 1 },
            { key: 'b', name: 'Umami flavour', options: 'Red, Blue, 12”', price: '₦43,580.77', qty: 1 },
          ]}
          onQtyChange={() => undefined}
          subtotal="₦87,161.54"
          taxes="₦6,537.12"
          total="₦93,698.66"
          onBack={() => undefined}
          onCheckout={() => undefined}
        />
      ),
    },
  ],
}

export default story
