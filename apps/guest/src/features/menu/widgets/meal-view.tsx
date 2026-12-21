import { useState } from 'react'
import { Box, Button, Drawer, Row, Stack, Text, Thumbnail } from '@servd/ui'
import {
  formatNaira,
  sidePrice,
  sidesFor,
  unitPrice,
  variationPrice,
  variationsFor,
  type MenuItem,
} from '../../../data/use-cart'

/**
 * Item-detail sheet (Browse overlay). A bottom sheet on phone / right drawer on desktop (frozen
 * `Drawer`), with the item photo, name + live price, variation (single-select) + sides (multi-select)
 * pickers with per-option prices + sold-out states, a quantity stepper, and Add-to-cart (disabled
 * until a required variation is chosen, or when sold out). App-local because the frozen
 * `ItemDetailSheet` only renders variation-group *headers*, not the interactive priced pickers this
 * needs (shared-vs-separate rule). Ported from the old `menu-cart.tsx` `MealView`.
 */
export function MealView({
  item,
  isDesktop,
  onClose,
  onAdd,
  readOnly = false,
}: Readonly<{
  item: MenuItem
  isDesktop: boolean
  onClose: () => void
  onAdd?: (variationId: string, sideIds: string[], qty: number) => void
  /** Owner preview: show the dish, its variations and sides with prices, but no picking/qty/Add —
   * a preview must never look (or act) like something you can order from. */
  readOnly?: boolean
}>) {
  const variations = variationsFor(item)
  const sides = sidesFor(item)
  const [variationId, setVariationId] = useState<string | null>(null)
  const [sideIds, setSideIds] = useState<string[]>([])
  const [qty, setQty] = useState(1)

  const price = unitPrice(item, variationId, sideIds)
  const selectedVariation = variations.find((v) => v.id === variationId)
  const anyVariationAvailable = variations.length === 0 || variations.some((v) => !v.soldOut)
  const canAdd =
    !item.soldOut &&
    anyVariationAvailable &&
    (variations.length === 0 || (variationId !== null && !selectedVariation?.soldOut))

  const toggleSide = (id: string) => {
    if (sides.find((s) => s.id === id)?.soldOut) return
    setSideIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))
  }

  return (
    <Drawer open direction={isDesktop ? 'right' : 'bottom'} size="md" title={item.name} onClose={onClose}>
      <Stack gap={4}>
        {item.tag && (
          <Row>
            <Box bg="page" radius="pill" px={3} py={1}>
              <Text size="xs" weight="medium">
                {item.tag}
              </Text>
            </Box>
          </Row>
        )}

        <Thumbnail src={item.photoUrl ?? undefined} alt={item.name} size="lg" />

        <Stack gap={1}>
          <Text size="base" weight="semibold">
            {item.name}
          </Text>
          <Text size="body-sm" weight="medium" tone="text-muted">
            {formatNaira(price)}
          </Text>
          {item.description && (
            <Text size="body-sm" tone="text-muted">
              {item.description}
            </Text>
          )}
        </Stack>

        {variations.length > 0 && (
          <Stack gap={2}>
            <Text size="body-sm" weight="semibold">
              Variation
            </Text>
            <Stack gap={1}>
              {variations.map((v) => {
                const selected = v.id === variationId
                return (
                  <OptionRow
                    key={v.id}
                    label={v.label}
                    price={formatNaira(variationPrice(v) ?? 0)}
                    selected={selected}
                    soldOut={v.soldOut}
                    onSelect={() => !readOnly && !v.soldOut && setVariationId(v.id)}
                    readOnly={readOnly}
                  />
                )
              })}
            </Stack>
          </Stack>
        )}

        {sides.length > 0 && (
          <Stack gap={2}>
            <Text size="body-sm" weight="semibold">
              Sides
            </Text>
            <Stack gap={1}>
              {sides.map((s) => (
                <OptionRow
                  key={s.id}
                  label={s.label}
                  price={`+${formatNaira(sidePrice(s))}`}
                  selected={sideIds.includes(s.id)}
                  soldOut={s.soldOut}
                  onSelect={() => !readOnly && toggleSide(s.id)}
                  readOnly={readOnly}
                />
              ))}
            </Stack>
          </Stack>
        )}

        {readOnly ? (
          <Text size="body-sm" tone="text-muted">
            Preview only — ordering is turned off.
          </Text>
        ) : (
        <Row gap={3} align="center">
          <Row gap={3} align="center">
            <Button variant="secondary" size="sm" disabled={qty <= 1} onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
              −
            </Button>
            <Text size="sm" weight="medium">
              {qty}
            </Text>
            <Button variant="secondary" size="sm" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Increase quantity">
              +
            </Button>
          </Row>
          <Button
            variant="primary"
            size="md"
            fullWidth
            disabled={!canAdd}
            onClick={() => canAdd && onAdd?.(variationId ?? '', sideIds, qty)}
          >
            {item.soldOut || !anyVariationAvailable ? 'Out of stock' : 'Add to cart'}
          </Button>
        </Row>
        )}
      </Stack>
    </Drawer>
  )
}

/** One selectable option row (variation = radio, side = checkbox) with price + sold-out. */
function OptionRow({
  label,
  price,
  selected,
  soldOut,
  onSelect,
  readOnly = false,
}: Readonly<{ label: string; price: string; selected: boolean; soldOut?: boolean; onSelect: () => void; readOnly?: boolean }>) {
  return (
    <Box
      as="button"
      onClick={onSelect}
      aria-checked={selected}
      aria-disabled={soldOut}
      radius="input"
      bg={selected && !soldOut ? 'badge-bg' : undefined}
      px={3}
      py={3}
      style={{ textAlign: 'left', opacity: soldOut ? 0.5 : 1, cursor: readOnly ? 'default' : soldOut ? 'not-allowed' : 'pointer' }}
    >
      <Row gap={2} align="center" justify="between">
        <Text size="sm" tone={selected && !soldOut ? 'text-link' : 'text'}>
          {label}
        </Text>
        <Text size="sm" tone="text-muted">
          {soldOut ? 'Out of stock' : price}
        </Text>
      </Row>
    </Box>
  )
}
