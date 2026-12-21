import { useState } from 'react'
import { Box, Menu, Row, StoreChip } from '@servd/ui'
import { ChevronDown } from '@icons'
import { categoryIcon } from '../helpers/category-icon'

export interface NavCategory {
  id: string
  label: string
}

/** Desktop shows this many chips before the rest fold into "More". */
const DESKTOP_VISIBLE = 6

/**
 * The storefront's category chips (Figma 105:21862 desktop · 2036:781 phone). Desktop: up to six chips,
 * the rest in a "More" menu (the active category is always kept visible). Phone: every chip in a
 * horizontally swipeable strip with the smaller chip size.
 */
export function CategoryNav({
  categories,
  activeId,
  onSelect,
  isPhone,
}: Readonly<{
  categories: NavCategory[]
  activeId: string
  onSelect: (id: string) => void
  isPhone: boolean
}>) {
  const [moreOpen, setMoreOpen] = useState(false)

  if (isPhone) {
    return (
      <Box style={{ overflowX: 'auto', paddingInline: 12, paddingBlock: 10, scrollbarWidth: 'none' }}>
        <Row gap={2} style={{ width: 'max-content' }}>
          {categories.map((c) => (
            <StoreChip
              key={c.id}
              size="sm"
              label={c.label}
              active={c.id === activeId}
              onClick={() => onSelect(c.id)}
            />
          ))}
        </Row>
      </Box>
    )
  }

  const overflow = categories.length > DESKTOP_VISIBLE
  const head = overflow ? categories.slice(0, DESKTOP_VISIBLE - 1) : categories
  const rest = overflow ? categories.slice(DESKTOP_VISIBLE - 1) : []
  // Keep an active category that lives in the overflow visible by swapping it into the last slot.
  const activeInRest = rest.find((c) => c.id === activeId)
  const shown = activeInRest ? [...head, activeInRest] : head
  const menuItems = rest
    .filter((c) => c.id !== activeInRest?.id)
    .map((c) => ({ label: c.label, onSelect: () => onSelect(c.id) }))

  return (
    <Box style={{ maxWidth: 1200, marginInline: 'auto', paddingInline: 24, paddingBlock: 16 }}>
      <Row gap={2} style={{ flexWrap: 'wrap' }}>
        {shown.map((c) => (
          <StoreChip
            key={c.id}
            label={c.label}
            icon={categoryIcon(c.id, c.label)}
            active={c.id === activeId}
            onClick={() => onSelect(c.id)}
          />
        ))}
        {menuItems.length > 0 ? (
          <Menu open={moreOpen} onClose={() => setMoreOpen(false)} items={menuItems} label="More categories">
            <StoreChip label="More" trailingIcon={<ChevronDown size={16} />} onClick={() => setMoreOpen((v) => !v)} />
          </Menu>
        ) : null}
      </Row>
    </Box>
  )
}
