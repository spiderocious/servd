import { useState } from 'react'
import { MealModal } from './meal-modal'
import type { StoryModule } from '../../_preview/story-types'

function Demo({ readOnly = false }: { readOnly?: boolean }) {
  const [v, setV] = useState<string | null>(null)
  const [s, setS] = useState<string[]>([])
  const [q, setQ] = useState(2)
  return (
    <MealModal
      tags={['Peppersoup', 'Catfish']}
      name="Nigerian jollof rice and stew in hot sauce. (4 pack)"
      price="₦43,580.77"
      variations={[{ id: 'a', label: 'Small', price: '₦30,000.00' }, { id: 'b', label: 'Large', price: '₦43,580.77' }]}
      variationId={v}
      onVariationChange={setV}
      sides={[{ id: 'x', label: 'Plantain', price: '+₦500.00' }]}
      sideIds={s}
      onSideToggle={(id) => setS((p) => (p.includes(id) ? p.filter((i) => i !== id) : [...p, id]))}
      qty={q}
      onQtyChange={setQ}
      addLabel="Add to cart"
      canAdd={v !== null}
      onAdd={() => undefined}
      readOnly={readOnly}
      onClose={() => undefined}
    />
  )
}

const story: StoryModule = {
  name: 'MealModal',
  states: [
    { label: 'Variation required (fixed overlay)', render: () => <Demo /> },
    { label: 'Read-only preview', render: () => <Demo readOnly /> },
  ],
}
export default story
