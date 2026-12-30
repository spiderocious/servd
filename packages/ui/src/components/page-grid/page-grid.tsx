import { useEffect, useRef, useState } from 'react'
import { cn } from '@servd/core'
import { Camera, Trash2 } from '@icons'

export interface PageGridItem {
  id: string
  /** Thumbnail URL; null for a PDF (shown as a file tile). */
  src: string | null
  /** The advisory sharpness result; `uploading` shows a progress bar; `error` a failed upload. */
  state: 'good' | 'blurry' | 'uploading' | 'error' | 'checking'
  /** 0–1, while uploading. */
  progress?: number
}

export interface PageGridProps {
  pages: ReadonlyArray<PageGridItem>
  /** Called with the page ids in their new order (after a press-and-hold drag). */
  onReorder: (ids: string[]) => void
  onRemove: (id: string) => void
  /** The "Add page" tile. */
  onAdd: () => void
  className?: string
}

const HOLD_MS = 350
const MOVE_SLOP = 8

/**
 * PageGrid — the "N pages added" grid of the AI-Snap phone flow (Figma 6060:31476): a 3-up grid of page tiles with a
 * "Page N" chip, a "Looks good / Looks blurry" caption (blurry tiles outlined amber), a remove button and a trailing
 * "Add page" tile. **Press and hold** a tile to pick it up, drag it over another to change the order, release to drop.
 * Presentational: the app owns the page list and what reordering/removing means.
 */
export function PageGrid({ pages, onReorder, onRemove, onAdd, className }: Readonly<PageGridProps>) {
  const [order, setOrder] = useState<string[]>(() => pages.map((p) => p.id))
  const [dragging, setDragging] = useState<string | null>(null)
  const holdTimer = useRef<number | null>(null)
  const start = useRef<{ x: number; y: number } | null>(null)
  const dragRef = useRef<string | null>(null)
  const orderRef = useRef(order)
  const gridRef = useRef<HTMLDivElement>(null)

  // Follow the parent's list (adds/removes/server order) whenever we're not mid-drag.
  useEffect(() => {
    if (dragRef.current === null) {
      const ids = pages.map((p) => p.id)
      setOrder(ids)
      orderRef.current = ids
    }
  }, [pages])

  // Once a tile is picked up, stop the page from scrolling under the finger.
  useEffect(() => {
    const el = gridRef.current
    if (!el) return
    const block = (e: TouchEvent) => {
      if (dragRef.current !== null && e.cancelable) e.preventDefault()
    }
    el.addEventListener('touchmove', block, { passive: false })
    return () => el.removeEventListener('touchmove', block)
  }, [])

  const clearHold = () => {
    if (holdTimer.current !== null) {
      window.clearTimeout(holdTimer.current)
      holdTimer.current = null
    }
  }

  function onPointerDown(e: React.PointerEvent, id: string) {
    start.current = { x: e.clientX, y: e.clientY }
    clearHold()
    holdTimer.current = window.setTimeout(() => {
      dragRef.current = id
      setDragging(id)
      navigator.vibrate?.(15)
    }, HOLD_MS)
  }

  function onPointerMove(e: React.PointerEvent) {
    if (dragRef.current === null) {
      const s = start.current
      if (s && Math.hypot(e.clientX - s.x, e.clientY - s.y) > MOVE_SLOP) clearHold() // a scroll/swipe, not a hold
      return
    }
    const target = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('[data-page-id]')
    const overId = target?.dataset.pageId
    if (!overId || overId === dragRef.current) return
    const cur = [...orderRef.current]
    const from = cur.indexOf(dragRef.current)
    const to = cur.indexOf(overId)
    if (from < 0 || to < 0) return
    cur.splice(to, 0, cur.splice(from, 1)[0] as string)
    orderRef.current = cur
    setOrder(cur)
  }

  function endDrag() {
    clearHold()
    if (dragRef.current !== null) {
      const ids = orderRef.current
      dragRef.current = null
      setDragging(null)
      if (ids.join() !== pages.map((p) => p.id).join()) onReorder(ids)
    }
  }

  const byId = new Map(pages.map((p) => [p.id, p]))
  const label = (id: string) => `Page ${pages.findIndex((p) => p.id === id) + 1}`

  return (
    <div ref={gridRef} className={cn('grid grid-cols-3 gap-[12px]', className)} onPointerUp={endDrag} onPointerCancel={endDrag} onPointerMove={onPointerMove}>
      {order.map((id, idx) => {
        const p = byId.get(id)
        if (!p) return null
        return (
          <div
            key={id}
            data-page-id={id}
            onPointerDown={(e) => onPointerDown(e, id)}
            onContextMenu={(e) => e.preventDefault()}
            className={cn('flex touch-pan-y flex-col gap-[4px] select-none', dragging === id && 'scale-[1.04] opacity-80')}
          >
            <div
              className={cn(
                'relative aspect-[3/4] overflow-hidden rounded-[12px] bg-page',
                p.state === 'blurry' ? 'border-2 border-warning' : p.state === 'error' ? 'border-2 border-negative' : 'border border-border',
              )}
            >
              {p.src ? <img src={p.src} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" /> : <span className="absolute inset-0 flex items-center justify-center text-[12px] font-semibold text-brand">PDF</span>}
              <span className="absolute top-[8px] left-[8px] rounded-pill bg-panel px-[8px] py-[2px] text-[12px] font-semibold text-text">{`Page ${idx + 1}`}</span>
              <button
                type="button"
                aria-label={`Remove page ${idx + 1}`}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => onRemove(id)}
                className="absolute top-[6px] right-[6px] flex h-[28px] w-[28px] items-center justify-center rounded-[8px] bg-panel text-text"
              >
                <Trash2 size={15} />
              </button>
              {p.state === 'uploading' ? (
                <span className="absolute inset-x-0 bottom-0 h-[4px] bg-black/20">
                  <span className="block h-full bg-brand" style={{ width: `${Math.round((p.progress ?? 0) * 100)}%` }} />
                </span>
              ) : null}
            </div>
            <span
              className={cn(
                'text-[12px] font-semibold',
                p.state === 'blurry' ? 'text-warning' : p.state === 'error' ? 'text-negative' : 'text-text-muted',
              )}
            >
              {p.state === 'blurry' ? 'Looks blurry' : p.state === 'good' ? 'Looks good' : p.state === 'error' ? 'Upload failed' : p.state === 'uploading' ? `Uploading ${Math.round((p.progress ?? 0) * 100)}%` : 'Checking…'}
            </span>
            <span className="sr-only">{label(id)}</span>
          </div>
        )
      })}
      <button
        type="button"
        onClick={onAdd}
        className="flex aspect-[3/4] flex-col items-center justify-center gap-[6px] rounded-[12px] border-2 border-dashed border-border-focus bg-info-bg text-[13px] font-medium text-brand"
      >
        <Camera size={20} />
        Add page
      </button>
    </div>
  )
}
