import { useCallback } from 'react'
import { EP, useExportJobs } from '@servd/api'
import type { ExportKind, ReportRange } from '../types/reports'

/** Each export kind POSTs to its own endpoint (the backend routes them to the matching report read).
 * `?range=` carries the window, exactly like the read endpoints. */
const EXPORT_EP: Record<ExportKind, string> = {
  summary: EP.OWNER_REPORTS_SUMMARY_EXPORT,
  item_sales: EP.OWNER_REPORTS_SALES_ITEMS_EXPORT_PDF,
  payments: EP.OWNER_REPORTS_PAYMENTS_ITEMS_EXPORT_PDF,
  waiter_calls: EP.OWNER_REPORTS_WAITER_CALLS_EXPORT,
  prep_time: EP.OWNER_REPORTS_PREP_TIME_EXPORT,
}

const EXPORT_TITLE: Record<ExportKind, string> = {
  summary: 'Summary report',
  item_sales: 'Item sales report',
  payments: 'Payments report',
  waiter_calls: 'Waiter calls report',
  prep_time: 'Prep time report',
}

export interface ReportExportController {
  /** Enqueue the export. A no-op while the same report + range is already running. */
  start: () => void
  /** True while this report + range export is queued/processing — drive the button's loading state. */
  busy: boolean
}

/**
 * One hook per export button: enqueues the PDF for `kind` over `range`. Tracking, polling, persistence
 * across navigation/refresh, the floating tray and the ready/failed toasts are app-level export jobs
 * (`@servd/api` `useExportJobs`), so leaving this page never loses the export.
 */
export function useReportExport(kind: ExportKind, range: ReportRange): ReportExportController {
  const { start, isRunning } = useExportJobs()
  const dedupeKey = `reports:${kind}:${range}`
  const busy = isRunning(dedupeKey)
  const run = useCallback(() => {
    if (busy) return
    start({ source: 'reports', dedupeKey, title: EXPORT_TITLE[kind], path: `${EXPORT_EP[kind]}?range=${range}` })
  }, [busy, start, dedupeKey, kind, range])
  return { start: run, busy }
}
