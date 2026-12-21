import { useState } from 'react'
import { cn } from '@servd/core'
import { X } from '@icons'
import { Button } from '../../primitives/button'
import { useBreakpoint } from '../../primitives/layout/responsive'
import { Drawer } from '../drawer'
import { Modal } from '../modal'
import { Spinner } from '../spinner'
import { ExportTrayList } from './export-tray-list'

export type ExportTrayStatus = 'queued' | 'processing' | 'ready' | 'failed'

export interface ExportTrayItem {
  id: string
  title: string
  status: ExportTrayStatus
  /** ISO timestamp the export was requested. */
  requestedAt: string
  /** Server stage: queued | retrieving | processing | generating | finalizing | ready. Drives the status line. */
  stage?: string
  /** 0–100 server progress, drives the progress bar. */
  progress?: number
}

export interface ExportTrayProps {
  /** Every tracked export (newest first). The tray hides itself when empty. */
  items: ReadonlyArray<ExportTrayItem>
  onDownload: (id: string) => void
  onDismiss: (id: string) => void
  /** Cancel an unfinished export (queued/processing). */
  onCancel: (id: string) => void
  /** Remove every finished export (shown as the sheet's footer action). */
  onClearFinished: () => void
  className?: string
}

function summary(items: ReadonlyArray<ExportTrayItem>): string {
  const active = items.filter((i) => i.status === 'queued' || i.status === 'processing')
  if (active.length === 1) {
    const one = active[0]
    return `Preparing ${one?.title ?? 'export'}… ${Math.round(one?.progress ?? 0)}%`
  }
  if (active.length > 1) return `Preparing ${active.length} exports…`
  const ready = items.filter((i) => i.status === 'ready').length
  const failed = items.length - ready
  if (ready > 0 && failed === 0) return ready === 1 ? '1 export ready' : `${ready} exports ready`
  if (ready === 0) return failed === 1 ? '1 export failed' : `${failed} exports failed`
  return `${ready} ready · ${failed} failed`
}

/**
 * ExportTray — the floating export indicator (Figma 114:26211 desktop / 114:26232 mobile): a dark pill
 * pinned bottom-right on desktop, and above the bottom nav on phone, showing what's being prepared and
 * a "View" action. View opens the full list — a bottom sheet on phone (scrollable, 90dvh max, via
 * `Drawer`) and a centered modal on tablet/desktop. Presentational: the consumer owns the data
 * (`@servd/api` `useExportJobs`) and the download/dismiss handlers. Progress is indeterminate (the
 * backend reports queued/processing/ready, not a percentage).
 */
export function ExportTray({ items, onDownload, onDismiss, onCancel, onClearFinished, className }: Readonly<ExportTrayProps>) {
  const [open, setOpen] = useState(false)
  const isPhone = useBreakpoint() === 'base'
  if (items.length === 0) return null

  const active = items.some((i) => i.status === 'queued' || i.status === 'processing')
  const hasFinished = items.some((i) => i.status === 'ready' || i.status === 'failed')
  const close = () => setOpen(false)
  const body = (
    <div className="flex flex-col gap-4">
      <ExportTrayList items={items} onDownload={onDownload} onDismiss={onDismiss} onCancel={onCancel} />
      {hasFinished ? (
        <Button variant="ghost" size="sm" onClick={onClearFinished}>Clear finished</Button>
      ) : null}
    </div>
  )

  return (
    <>
      <div
        role="status"
        aria-live="polite"
        // Phone: clear the 60px bottom nav (+ safe area); desktop: 24px from the corner.
        className={cn(
          'fixed right-4 bottom-[calc(76px+env(safe-area-inset-bottom))] left-4 z-40 flex items-center gap-3 rounded-pill bg-tooltip-bg py-2 pr-2 pl-4 text-text-on-dark shadow-modal',
          'md:right-6 md:bottom-6 md:left-auto md:w-auto md:min-w-[320px] md:max-w-[420px]',
          className,
        )}
      >
        {active ? <Spinner size="sm" /> : null}
        <span className="min-w-0 flex-1 truncate text-sm font-semibold">{summary(items)}</span>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="h-8 shrink-0 rounded-pill bg-white px-3 text-sm font-medium text-[#1e1f21] transition-opacity hover:opacity-90"
        >
          View
        </button>
        {!active ? (
          <button
            type="button"
            onClick={onClearFinished}
            aria-label="Dismiss finished exports"
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-text-on-dark/70 transition-colors hover:bg-white/10"
          >
            <X size={16} />
          </button>
        ) : null}
      </div>
      {isPhone ? (
        <Drawer open={open} direction="bottom" title="Exports" onClose={close}>{body}</Drawer>
      ) : (
        <Modal open={open} title="Exports" onClose={close} contentClassName="w-[480px] max-w-[calc(100vw-32px)]">{body}</Modal>
      )}
    </>
  )
}
