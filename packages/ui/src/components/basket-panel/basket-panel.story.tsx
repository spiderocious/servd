import { useState } from 'react'
import { BasketPanel } from './basket-panel'
import type { BasketLine } from './basket-panel'
import type { StoryModule } from '../../_preview/story-types'

function Demo({ empty = false }: { empty?: boolean }) {
  const [lines, setLines] = useState<BasketLine[]>(
    empty
      ? []
      : [
          { key: 'a', name: 'Catfish peppersoup', options: 'Classic, Rice, Plantain', price: '₦43,580.77', qty: 1 },
          { key: 'b', name: 'Goat meat peppersoup', options: 'Large', price: '₦12,000.00', qty: 2 },
        ],
  )
  const [note, setNote] = useState('')
  return (
    <BasketPanel
      lines={lines}
      onQtyChange={(k, q) => setLines((ls) => (q <= 0 ? ls.filter((l) => l.key !== k) : ls.map((l) => (l.key === k ? { ...l, qty: q } : l))))}
      note={note}
      onNoteChange={setNote}
      subtotal="₦55,580.77"
      taxes="₦4,168.56"
      total="₦59,749.33"
      onClose={() => undefined}
      onClear={() => setLines([])}
      onCheckout={() => undefined}
    />
  )
}

const story: StoryModule = {
  name: 'BasketPanel',
  states: [
    { label: 'With lines (fixed overlay — close with the scrim)', render: () => <Demo /> },
    { label: 'Empty', render: () => <Demo empty /> },
  ],
}

export default story
