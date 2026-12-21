import { useCallback } from 'react'
import { EP, useExportJobs } from '@servd/api'

const AUDIT_EXPORT_KEY = 'audit:log'

export interface AuditExportController {
  start: () => void
  /** True while an audit export is queued/processing — drive the button's loading state. */
  busy: boolean
}

/**
 * Starts a PDF export of the owner audit log. Tracking, polling, persistence (survives navigation and
 * refresh), the floating tray and the ready/failed toasts all live in the app-level export jobs
 * (`@servd/api` `useExportJobs`); this hook only enqueues and reports "is mine running".
 */
export function useAuditExport(): AuditExportController {
  const { start, isRunning } = useExportJobs()
  const run = useCallback(
    () => start({ source: 'audit', dedupeKey: AUDIT_EXPORT_KEY, title: 'Audit log', path: EP.OWNER_AUDIT_EXPORT }),
    [start],
  )
  return { start: run, busy: isRunning(AUDIT_EXPORT_KEY) }
}
