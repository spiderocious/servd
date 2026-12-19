import { OrderCard, type OrderItem, type OrderStatus } from './order-card'
import { Stack } from '../../primitives/layout/stack/stack'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

const ITEMS: OrderItem[] = [
  { quantity: 2, name: 'Catfish peppersoup', options: 'Large · Extra fish', price: '₦11,000.00' },
  { quantity: 1, name: 'Jollof rice', options: 'With dodo · Grilled chicken', price: '₦5,500.00' },
  { quantity: 2, name: 'Zobo', options: 'Chilled', price: '₦2,000.00' },
]

function Card({ status, timerLabel }: { status: OrderStatus; timerLabel?: string }) {
  return (
    <OrderCard
      tableNumber={12}
      orderId="ORD-2041"
      placedTime="Placed 7:34 PM"
      meta="5 items · 3 plates"
      total="₦18,500.00"
      paymentStatus="paid"
      status={status}
      items={ITEMS}
      kitchenNote="Note for kitchen: No onions on the suya, please."
      timerLabel={timerLabel}
      onPrimaryAction={status !== 'served' ? () => {} : undefined}
      onSecondaryAction={status !== 'served' ? () => {} : undefined}
    />
  )
}

const story: StoryModule = {
  name: 'OrderCard',
  states: [
    { label: 'incoming → preparing (timer) → ready', render: () => (
      <Box maxW="md">
        <Stack gap={4}>
          <Card status="incoming" />
          <Card status="preparing" timerLabel="14 mins left" />
          <Card status="ready" />
        </Stack>
      </Box>
    ) },
    { label: 'over_time · served', render: () => (
      <Box maxW="md">
        <Stack gap={4}>
          <Card status="over_time" timerLabel="3 mins over" />
          <Card status="served" />
        </Stack>
      </Box>
    ) },
  ],
}

export default story
