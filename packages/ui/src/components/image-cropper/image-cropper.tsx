import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { cn } from '@servd/core'
import { X, ZoomIn, ZoomOut } from '@icons'
import { Button } from '../../primitives/button'
import { Slider } from '../../primitives/slider'
import { Text } from '../../primitives/text'
import { useBreakpoint } from '../../primitives/layout/responsive'
import { FileUpload } from '../file-upload'

export interface ImageCropperProps {
  /** Whether the cropper modal is open. */
  open: boolean
  /** Close without saving (scrim click, Escape, Cancel, close button). */
  onClose: () => void
  /**
   * Called with the cropped square image as a `File` when the user saves. May be async — while it
   * resolves the dialog shows a saving state (pass `busy` to drive it from the parent's mutation, or
   * let the component await the returned promise). The consumer owns the upload.
   */
  onCropped: (file: File) => void | Promise<void>
  /** Dialog heading. Default "Update your logo". */
  title?: string
  /** Save-button label. Default "Save logo" (override for non-logo crops, e.g. "Save photo"). */
  saveLabel?: string
  /** Accept filter for the initial picker. Default images only. */
  accept?: string
  /** Output edge length in px for the exported square (the crop is re-sampled to this). Default 512. */
  outputSize?: number
  /** Output file name (sans extension). Default "logo". */
  fileName?: string
  /** Parent-driven busy flag (e.g. the upload mutation is pending) — disables the save button. */
  busy?: boolean
}

interface Loaded {
  url: string
  img: HTMLImageElement
  naturalW: number
  naturalH: number
}

const MIN_ZOOM = 1
const MAX_ZOOM = 4

/**
 * ImageCropper — a modal flow to pick an image, zoom/pan it over a fixed SQUARE crop frame, and export
 * the cropped region as a `File`. Built for the owner logo flow (note-2 #22): the settings "Restaurant
 * logo" control opens this instead of uploading a raw file.
 *
 * Centered dialog on tablet/desktop; a BOTTOM SHEET on phone (anchored to the bottom, rounded top, max 90dvh, body scrolls). It reuses
 * `FileUpload` for the drag-drop/click selection step, `Slider` for zoom, and draws the final crop to a
 * canvas (`toBlob`). Presentational only — no network: the consumer takes the `File` in `onCropped` and
 * runs its own presign/upload.
 *
 * The crop maths: the square frame is `frame` px on screen. The image is scaled so its SHORTER side
 * covers the frame at zoom=1 (`cover` fit), then multiplied by `zoom`; `offset` pans it, clamped so the
 * frame never shows empty space. Export maps the frame's top-left (in displayed-image space) back to
 * natural-image pixels and re-samples to `outputSize`.
 */
export function ImageCropper({
  open,
  onClose,
  onCropped,
  title = 'Update your logo',
  saveLabel = 'Save logo',
  accept = 'image/png,image/jpeg,image/webp',
  outputSize = 512,
  fileName = 'logo',
  busy = false,
}: Readonly<ImageCropperProps>) {
  const isPhone = useBreakpoint() === 'base'
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [saving, setSaving] = useState(false)

  const frameRef = useRef<HTMLDivElement>(null)
  const dragState = useRef<{ startX: number; startY: number; ox: number; oy: number } | null>(null)
  // Keep the latest onClose for the Escape handler without re-binding on every render.
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  // Reset everything when the modal closes, and revoke the object URL to avoid a leak.
  useEffect(() => {
    if (open) return
    setLoaded((prev) => {
      if (prev) URL.revokeObjectURL(prev.url)
      return null
    })
    setZoom(1)
    setOffset({ x: 0, y: 0 })
    setSaving(false)
  }, [open])

  // Body-scroll lock + Escape while open.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onCloseRef.current()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const onFiles = useCallback((files: File[]) => {
    const file = files[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      setLoaded((prev) => {
        if (prev) URL.revokeObjectURL(prev.url)
        return { url, img, naturalW: img.naturalWidth, naturalH: img.naturalHeight }
      })
      setZoom(1)
      setOffset({ x: 0, y: 0 })
    }
    img.onerror = () => URL.revokeObjectURL(url)
    img.src = url
  }, [])

  // Back to the drop zone to pick a different image (revokes the current object URL).
  const resetPick = useCallback(() => {
    setLoaded((prev) => {
      if (prev) URL.revokeObjectURL(prev.url)
      return null
    })
    setZoom(1)
    setOffset({ x: 0, y: 0 })
  }, [])

  /** The displayed frame size in px (square), measured from the live frame element. */
  const frameSize = () => frameRef.current?.clientWidth ?? 320

  /** Base `cover` scale (frame / shorter side) so the image always covers the frame at zoom=1. */
  const baseScale = (l: Loaded, frame: number) => frame / Math.min(l.naturalW, l.naturalH)

  /** Clamp an offset so the scaled image can't expose empty space inside the frame. */
  const clampOffset = useCallback(
    (l: Loaded, z: number, raw: { x: number; y: number }) => {
      const frame = frameSize()
      const scaledW = l.naturalW * baseScale(l, frame) * z
      const scaledH = l.naturalH * baseScale(l, frame) * z
      const maxX = Math.max(0, (scaledW - frame) / 2)
      const maxY = Math.max(0, (scaledH - frame) / 2)
      return {
        x: Math.min(maxX, Math.max(-maxX, raw.x)),
        y: Math.min(maxY, Math.max(-maxY, raw.y)),
      }
    },
    [],
  )

  const onZoom = (z: number) => {
    const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z))
    setZoom(next)
    if (loaded) setOffset((o) => clampOffset(loaded, next, o))
  }

  // ── Pointer drag to pan ──
  const onPointerDown = (e: ReactPointerEvent) => {
    if (!loaded) return
    e.currentTarget.setPointerCapture(e.pointerId)
    dragState.current = { startX: e.clientX, startY: e.clientY, ox: offset.x, oy: offset.y }
  }
  const onPointerMove = (e: ReactPointerEvent) => {
    const d = dragState.current
    if (!d || !loaded) return
    const raw = { x: d.ox + (e.clientX - d.startX), y: d.oy + (e.clientY - d.startY) }
    setOffset(clampOffset(loaded, zoom, raw))
  }
  const onPointerUp = (e: ReactPointerEvent) => {
    dragState.current = null
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
  }

  // ── Export: map the frame back to natural pixels and re-sample to a square. ──
  const exportCrop = useCallback(async () => {
    if (!loaded) return
    const frame = frameSize()
    const scale = baseScale(loaded, frame) * zoom
    // The image's natural-pixel point that sits at the frame's top-left corner.
    const srcX = (loaded.naturalW / 2) - (frame / 2 + offset.x) / scale
    const srcY = (loaded.naturalH / 2) - (frame / 2 + offset.y) / scale
    const srcSize = frame / scale

    const canvas = document.createElement('canvas')
    canvas.width = outputSize
    canvas.height = outputSize
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(loaded.img, srcX, srcY, srcSize, srcSize, 0, 0, outputSize, outputSize)

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), 'image/png', 0.92),
    )
    if (!blob) return
    const file = new File([blob], `${fileName}.png`, { type: 'image/png' })

    setSaving(true)
    try {
      await onCropped(file)
    } finally {
      setSaving(false)
    }
  }, [loaded, zoom, offset, outputSize, fileName, onCropped])

  if (!open) return null

  const working = saving || busy

  return (
    <div
      // z-[60] (above app chrome like the owner bottom nav, which is z-50) so the phone bottom
      // sheet's footer actions aren't covered by a fixed bottom bar.
      className={cn('fixed inset-0 z-[60] flex justify-center', isPhone ? 'items-end' : 'items-center p-4')}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="absolute inset-0 bg-black/[0.32]" onClick={working ? undefined : onClose} aria-hidden="true" />

      <div
        className={cn(
          'relative z-10 flex flex-col bg-panel shadow-modal',
          // Phone: bottom sheet (matches Drawer's bottom anchor). Tablet/desktop: centered card.
          isPhone
            ? 'max-h-[90dvh] w-full rounded-t-drawer'
            : 'max-h-[calc(100vh-32px)] w-full max-w-md rounded-card',
        )}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-border px-5 pt-5 pb-4">
          <Text as="h2" size="lg" weight="semibold">
            {title}
          </Text>
          <button
            type="button"
            onClick={onClose}
            disabled={working}
            aria-label="Close"
            className="ml-auto flex size-8 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-page disabled:opacity-50"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-5">
          {loaded ? (
            <>
              {/* Crop surface — a square frame with the image beneath, drag to pan. */}
              <div className="flex flex-col items-center gap-3">
                <div
                  ref={frameRef}
                  className="relative aspect-square w-full max-w-[320px] cursor-grab touch-none select-none overflow-hidden rounded-card bg-page active:cursor-grabbing"
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onPointerCancel={onPointerUp}
                >
                  {/* The image, centered + scaled + panned. */}
                  <img
                    src={loaded.url}
                    alt=""
                    draggable={false}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 max-w-none"
                    style={{
                      width: loaded.naturalW * baseScale(loaded, frameSize()) * zoom,
                      height: loaded.naturalH * baseScale(loaded, frameSize()) * zoom,
                      transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
                    }}
                  />
                  {/* Square guide ring overlaying the crop. */}
                  <div className="pointer-events-none absolute inset-0 rounded-card ring-1 ring-inset ring-white/60" aria-hidden="true" />
                </div>

                {/* Zoom control */}
                <div className="flex w-full max-w-[320px] items-center gap-3">
                  <ZoomOut size={16} className="shrink-0 text-text-muted" aria-hidden="true" />
                  <Slider
                    value={zoom}
                    onChange={onZoom}
                    min={MIN_ZOOM}
                    max={MAX_ZOOM}
                    step={0.01}
                    aria-label="Zoom"
                  />
                  <ZoomIn size={16} className="shrink-0 text-text-muted" aria-hidden="true" />
                </div>
                <Text size="sm" tone="text-muted" className="text-center">
                  Drag to reposition · pinch or use the slider to zoom
                </Text>
              </div>

              <button
                type="button"
                onClick={resetPick}
                className="self-center text-sm font-medium text-brand transition-colors hover:text-brand-hover"
              >
                Choose a different image
              </button>
            </>
          ) : (
            <FileUpload
              onFiles={onFiles}
              accept={accept}
              label="Drag an image here, or click to upload"
              hint="Square PNG or JPG, at least 400 px. Max 4 MB."
            />
          )}
        </div>

        {/* Footer */}
        <div className="flex shrink-0 items-center justify-end gap-3 border-t border-border px-5 pt-4 pb-5">
          <Button variant="ghost" onClick={onClose} disabled={working}>
            Cancel
          </Button>
          <Button variant="primary" onClick={exportCrop} loading={working} disabled={!loaded}>
            {saveLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
