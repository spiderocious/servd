import { useCallback } from 'react'
import { EP, useExportJobs } from '@servd/api'

/** The finance range codes the export endpoint understands (same set as the reports window). */
const SUPPORTED = new Set(['today', '7d', '30d', '90d', 'mtd'])

export interface FinanceExportController {
  start: () => void
  /** True while a payments export for this range is queued/processing. */
  busy: boolean
}

/**
 * "Export report" on the Finance/Payouts screen: enqueues the payments-report PDF for the selected
 * range through the shared export jobs (progress, cancel and the download live in the floating tray).
 * Same producer as the Reports → Payments export; the dedupe key is shared so the two never double-run.
 */
export function useFinanceExport(range: string): FinanceExportController {
  const { start, isRunning } = useExportJobs()
  const code = SUPPORTED.has(range) ? range : '7d'
  const dedupeKey = `reports:payments:${code}`
  const busy = isRunning(dedupeKey)
  const run = useCallback(() => {
    if (busy) return
    start({
      source: 'reports',
      dedupeKey,
      title: 'Payments report',
      path: `${EP.OWNER_REPORTS_PAYMENTS_ITEMS_EXPORT_PDF}?range=${code}`,
    })
  }, [busy, start, dedupeKey, code])
  return { start: run, busy }
}
