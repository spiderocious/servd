import { AlertCircle, CheckCircle2, Download, FileText, X } from '@icons'
import { Badge } from '../badge'
import { Button } from '../../primitives/button'
import { ProgressBar } from '../progress-bar'
import { Text } from '../../primitives/text'
import type { ExportTrayItem } from './export-tray'

function ago(iso: string): string {
  const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000))
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins} min ago`
  const hrs = Math.round(mins / 60)
  return hrs < 24 ? `${hrs} hr ago` : 'Yesterday'
}

const STATUS_COPY = { queued: 'Queued', processing: 'Preparing', ready: 'Ready', failed: "Couldn't generate" } as const

/** The status line under an in-flight export, from the server stage. */
const STAGE_COPY: Record<string, string> = {
  queued: 'Waiting to start',
  retrieving: 'Retrieving data…',
  processing: 'Data retrieved · processing…',
  generating: 'Generating PDF…',
  finalizing: 'Almost done · awaiting download',
}

export interface ExportTrayListProps {
  items: ReadonlyArray<ExportTrayItem>
  onDownload: (id: string) => void
  onDismiss: (id: string) => void
  onCancel: (id: string) => void
}

/** The rows inside the tray's sheet/modal: one per export — status icon, title, meta, action. */
export function ExportTrayList({ items, onDownload, onDismiss, onCancel }: Readonly<ExportTrayListProps>) {
  return (
    <ul className="m-0 flex list-none flex-col gap-2 p-0">
      {items.map((it) => {
        const active = it.status === 'queued' || it.status === 'processing'
        return (
          <li key={it.id} className="flex items-center gap-3 rounded-card border border-border bg-panel p-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-page">
              {active ? (
                <FileText size={20} className="text-brand" aria-hidden="true" />
              ) : it.status === 'ready' ? (
                <CheckCircle2 size={20} className="text-positive" aria-hidden="true" />
              ) : (
                <AlertCircle size={20} className="text-destructive" aria-hidden="true" />
              )}
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-1">
              <Text size="base" weight="semibold" className="truncate">{it.title}</Text>
              {active ? (
                <>
                  <ProgressBar value={it.progress ?? 0} size="sm" label={`${it.title} export progress`} />
                  <Text size="sm" tone="text-muted">
                    {STAGE_COPY[it.stage ?? 'queued'] ?? STATUS_COPY[it.status]} · {Math.round(it.progress ?? 0)}%
                  </Text>
                </>
              ) : (
                <span className="flex flex-wrap items-center gap-2">
                  <Badge size="sm" variant={it.status === 'ready' ? 'positive' : 'negative'}>
                    {STATUS_COPY[it.status]}
                  </Badge>
                  <Text size="sm" tone="text-muted">{ago(it.requestedAt)}</Text>
                </span>
              )}
            </span>
            {it.status === 'ready' ? (
              <Button size="sm" variant="primary" leftIcon={<Download size={14} />} onClick={() => onDownload(it.id)}>
                Download
              </Button>
            ) : null}
            {active ? (
              <Button size="sm" variant="secondary" onClick={() => onCancel(it.id)} aria-label={`Cancel ${it.title} export`}>
                Cancel
              </Button>
            ) : (
              <button
                type="button"
                onClick={() => onDismiss(it.id)}
                aria-label={`Remove ${it.title}`}
                className="flex size-8 shrink-0 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-page"
              >
                <X size={16} />
              </button>
            )}
          </li>
        )
      })}
    </ul>
  )
}
