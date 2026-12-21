import { useState } from 'react'
import { MealModal } from '@servd/ui'
import {
  displayPrice,
  formatNaira,
  sidePrice,
  sidesFor,
  unitPrice,
  variationPrice,
  variationsFor,
  type MenuItem,
} from '../../../data/use-cart'

/**
 * The dish detail (Figma 1:5697): wires a `MealModal` to the item — the live price follows the chosen
 * variation + sides, "Add to cart" stays disabled until a required variation is chosen (or when the dish
 * is out of stock), and the quantity stepper feeds the basket. `readOnly` is the owner preview.
 */
export function MealView({
  item,
  categoryName,
  onClose,
  onAdd,
  readOnly = false,
}: Readonly<{
  item: MenuItem
  /** Shown as the first tag chip. */
  categoryName?: string
  onClose: () => void
  onAdd?: (variationId: string, sideIds: string[], qty: number) => void
  /** Owner preview: show the dish, its variations and sides with prices, but nothing orderable. */
  readOnly?: boolean
}>) {
  const variations = variationsFor(item)
  const sides = sidesFor(item)
  const [variationId, setVariationId] = useState<string | null>(null)
  const [sideIds, setSideIds] = useState<string[]>([])
  const [qty, setQty] = useState(1)

  const selectedVariation = variations.find((v) => v.id === variationId)
  const anyVariationAvailable = variations.length === 0 || variations.some((v) => !v.soldOut)
  const canAdd =
    !item.soldOut &&
    anyVariationAvailable &&
    (variations.length === 0 || (variationId !== null && !selectedVariation?.soldOut))

  // Until a required variation is chosen the price is "From <cheapest>"; after, it follows the choice.
  const pricedByVariation = variations.length > 0
  const priceText =
    pricedByVariation && variationId === null
      ? `From ${formatNaira(displayPrice(item))}`
      : formatNaira(unitPrice(item, variationId, sideIds))
  const tags = [categoryName, item.tag].filter((t): t is string => Boolean(t))

  return (
    <MealModal
      tags={tags}
      imageUrl={item.photoUrl}
      name={item.name}
      price={priceText}
      description={item.description}
      variations={variations.map((v) => ({
        id: v.id,
        label: v.label,
        price: variationPrice(v) !== null ? formatNaira(variationPrice(v) ?? 0) : '',
        soldOut: v.soldOut,
      }))}
      variationId={variationId}
      onVariationChange={setVariationId}
      sides={sides.map((s) => ({ id: s.id, label: s.label, price: `+${formatNaira(sidePrice(s))}`, soldOut: s.soldOut }))}
      sideIds={sideIds}
      onSideToggle={(id) => setSideIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))}
      qty={qty}
      onQtyChange={setQty}
      addLabel={item.soldOut || !anyVariationAvailable ? 'Out of stock' : 'Add to cart'}
      canAdd={canAdd}
      onAdd={() => canAdd && onAdd?.(variationId ?? '', sideIds, qty)}
      readOnly={readOnly}
      onClose={onClose}
    />
  )
}
