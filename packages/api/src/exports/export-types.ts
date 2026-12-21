/** Which backend export engine owns a job — decides the poll endpoint. */
export type ExportSource = 'audit' | 'reports'

export type ExportStatus = 'queued' | 'processing' | 'ready' | 'failed' | 'cancelled'

/** Where a live job is (drives the status line): queued → retrieving → processing → generating →
 * finalizing ("awaiting download") → ready. */
export type ExportStage = 'queued' | 'retrieving' | 'processing' | 'generating' | 'finalizing' | 'ready'

/** One tracked export job (the persisted shape — kept small, no secrets beyond the presigned URL). */
export interface ExportJob {
  id: string
  source: ExportSource
  /** Identifies "the same export" (e.g. `reports:summary:7d`) so a button can disable while it runs. */
  dedupeKey: string
  title: string
  status: ExportStatus
  stage: ExportStage
  /** 0–100, from the server. */
  progress: number
  downloadUrl: string | null
  errorCode: string | null
  requestedAt: string
  completedAt: string | null
}

/** What a caller passes to start an export. */
export interface StartExportInput {
  source: ExportSource
  dedupeKey: string
  /** Fallback label used if the server's job view carries no title. */
  title: string
  /** The POST endpoint (with any `?range=` query) that enqueues the render job. */
  path: string
}

/** Lifecycle events the provider reports so the app can toast without @servd/api depending on ui. */
export type ExportEvent =
  | { type: 'ready'; job: ExportJob }
  | { type: 'failed'; job: ExportJob }
  | { type: 'request-failed'; title: string }
  | { type: 'cancel-failed'; title: string }

/** The two server job views (audit: `title`; reports: `reportTitle`), normalised by `normalizeJob`. */
export interface RawExportJob {
  id: string
  status: ExportStatus
  stage?: ExportStage
  progress?: number
  title?: string
  reportTitle?: string
  downloadUrl: string | null
  errorCode: string | null
  requestedAt: string
  completedAt: string | null
}

export function isTerminal(status: ExportStatus): boolean {
  return status === 'ready' || status === 'failed' || status === 'cancelled'
}
