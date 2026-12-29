import { useCallback, useEffect, useRef, useState } from 'react'
import { Box, Button, Row, StoreChip } from '@servd/ui'
import { ChevronLeft, ChevronRight } from '@icons'
import { categoryIcon } from '../helpers/category-icon'

export interface NavCategory {
  id: string
  label: string
}

/**
 * The storefront's single chip row (Figma 2036:3542 desktop · 6131:29307 phone): "Popular" then every
 * category of every live menu, flattened. When the chips overflow, a chevron appears at the clipped
 * edge(s) to page the row, and touch scrolling keeps native momentum. Same row on every width — phones
 * use the smaller chip and no icons.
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
  const scroller = useRef<HTMLDivElement>(null)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(false)

  const measure = useCallback(() => {
    const el = scroller.current
    if (!el) return
    setCanLeft(el.scrollLeft > 4)
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    measure()
    const el = scroller.current
    if (!el) return
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [measure, categories.length, isPhone])

  // Keep the active chip in view (e.g. after a chip tap or when scrolling the page moves the highlight).
  useEffect(() => {
    const el = scroller.current?.querySelector<HTMLElement>('[data-chip-active="true"]')
    el?.scrollIntoView?.({ behavior: 'smooth', inline: 'nearest', block: 'nearest' })
  }, [activeId])

  const page = (dir: 1 | -1) => {
    const el = scroller.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: 'smooth' })
  }

  return (
    <Box style={{ position: 'relative', maxWidth: 1200, marginInline: 'auto' }}>
      <div
        ref={scroller}
        onScroll={measure}
        style={{
          overflowX: 'auto',
          scrollBehavior: 'smooth',
          // iOS momentum + no scrollbar chrome; the chevrons are the desktop affordance.
          WebkitOverflowScrolling: 'touch',
          overscrollBehaviorX: 'contain',
          scrollbarWidth: 'none',
          paddingInline: isPhone ? 12 : 24,
          paddingBlock: isPhone ? 10 : 16,
        }}
      >
        <Row gap={2} style={{ width: 'max-content' }}>
          {categories.map((c) => (
            <span key={c.id} data-chip-active={c.id === activeId}>
              <StoreChip
                {...(isPhone ? { size: 'sm' as const } : { icon: categoryIcon(c.id, c.label) })}
                label={c.label}
                active={c.id === activeId}
                onClick={() => onSelect(c.id)}
              />
            </span>
          ))}
        </Row>
      </div>
      {canLeft ? <Edge side="left" onClick={() => page(-1)} /> : null}
      {canRight ? <Edge side="right" onClick={() => page(1)} /> : null}
    </Box>
  )
}

/** A fade + chevron pinned to one clipped edge of the row. */
function Edge({ side, onClick }: Readonly<{ side: 'left' | 'right'; onClick: () => void }>) {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        [side]: 0,
        display: 'flex',
        alignItems: 'center',
        paddingInline: 8,
        pointerEvents: 'none',
        background: `linear-gradient(to ${side === 'left' ? 'right' : 'left'}, var(--color-panel) 60%, transparent)`,
      }}
    >
      <span style={{ pointerEvents: 'auto' }}>
        <Button
          iconOnly
          variant="secondary"
          size="sm"
          aria-label={side === 'left' ? 'Scroll categories left' : 'Scroll categories right'}
          onClick={onClick}
        >
          {side === 'left' ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </Button>
      </span>
    </div>
  )
}
