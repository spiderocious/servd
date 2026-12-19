import { useState } from 'react'
import { KitchenTicket, type TicketItem } from './kitchen-ticket'
import { Grid } from '../../primitives/layout/grid/grid'
import { Box } from '../../primitives/layout/box/box'
import type { StoryModule } from '../../_preview/story-types'

function Interactive() {
  const [items, setItems] = useState<TicketItem[]>([
    { quantity: 2, name: 'Catfish peppersoup', note: 'Extra fish' },
    { quantity: 1, name: 'Jollof rice', note: 'With dodo' },
    { quantity: 2, name: 'Zobo', done: true, doneLabel: '2m ago' },
  ])
  const toggle = (i: number) =>
    setItems((prev) => prev.map((it, j) => (j === i ? { ...it, done: !it.done } : it)))
  return (
    <KitchenTicket
      tableNumber={12}
      orderId="ORD-2041"
      serverName="Ada"
      timerLabel="14:02"
      status="preparing"
      items={items}
      allergyNote="Allergy: peanuts — no satay sauce"
      onToggleItem={toggle}
      onAction={() => {}}
    />
  )
}

const DEMO: TicketItem[] = [
  { quantity: 1, name: 'Grilled tilapia', note: 'Medium' },
  { quantity: 2, name: 'Fried plantain' },
]

const story: StoryModule = {
  name: 'KitchenTicket',
  states: [
    { label: 'preparing (interactive checklist)', render: () => (
      <Box maxW="xs"><Interactive /></Box>
    ) },
    {
      label: 'new · ready · late',
      render: () => (
        <Grid cols={{ base: 1, lg: 3 }} gap={3}>
          <KitchenTicket tableNumber={4} orderId="ORD-2048" timerLabel="0:30" status="new"
                         items={DEMO} onToggleItem={() => {}} onAction={() => {}} />
          <KitchenTicket tableNumber={9} orderId="ORD-2039" timerLabel="Ready" status="ready"
                         items={DEMO.map((d) => ({ ...d, done: true }))} onToggleItem={() => {}} />
          <KitchenTicket tableNumber="A3" orderId="ORD-2031" timerLabel="23:10 · late" late
                         status="preparing" items={DEMO} onToggleItem={() => {}} onAction={() => {}} />
        </Grid>
      ),
    },
  ],
}

export default story
