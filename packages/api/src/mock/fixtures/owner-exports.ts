/**
 * Mock fixtures for the PDF export engine (audit log + reports), so the export tray can be exercised
 * in mock mode. A POST enqueues a job; the matching GET walks it queued → retrieving → processing →
 * generating → finalizing → ready by elapsed time (~9s); POST …/:id/cancel aborts it, then returns a mock download URL. Dev-only; the real backend owns this.
 *
 *   POST /owner/audit/export                       → job (queued)
 *   GET  /owner/audit/exports/:id                  → job
 *   POST /owner/reports/{summary,sales/items,payments/items,waiter-calls,prep-time}/export[/pdf]
 *   GET  /owner/reports/exports/:id                → job
 */

import { registerMocks } from '../mock-registry'

interface MockJob {
  id: string
  title: string
  requestedAt: number
  cancelled?: boolean
}

const JOBS = new Map<string, MockJob>()
let seq = 0

function enqueue(title: string) {
  seq += 1
  const job: MockJob = { id: `exp_mock_${Date.now()}_${seq}`, title, requestedAt: Date.now() }
  JOBS.set(job.id, job)
  return view(job)
}

/** Elapsed-time → [status, stage, progress]. ~1s queued, then retrieving/processing/generating/finalizing. */
function phase(age: number): ['queued' | 'processing' | 'ready', string, number] {
  if (age < 1000) return ['queued', 'queued', 0]
  if (age < 3000) return ['processing', 'retrieving', 10]
  if (age < 5000) return ['processing', 'processing', 40]
  if (age < 7000) return ['processing', 'generating', 70]
  if (age < 9000) return ['processing', 'finalizing', 90]
  return ['ready', 'ready', 100]
}

function view(job: MockJob) {
  const [status, stage, progress] = job.cancelled ? (['cancelled', 'queued', 0] as const) : phase(Date.now() - job.requestedAt)
  const ready = status === 'ready'
  return {
    id: job.id,
    title: job.title,
    reportTitle: job.title,
    status,
    stage,
    progress,
    downloadUrl: ready ? `https://mock.blob/exports/${job.id}.pdf` : null,
    errorCode: null,
    requestedAt: new Date(job.requestedAt).toISOString(),
    completedAt: ready || job.cancelled ? new Date(job.requestedAt + 9000).toISOString() : null,
  }
}

function cancel(id: string) {
  const job = JOBS.get(id)
  if (job && Date.now() - job.requestedAt < 9000) job.cancelled = true
  return view(job ?? { id, title: 'Export', requestedAt: 0 })
}

const REPORT_POSTS: Array<[string, string]> = [
  ['/owner/reports/summary/export', 'Summary report'],
  ['/owner/reports/sales/items/export/pdf', 'Item sales report'],
  ['/owner/reports/payments/items/export/pdf', 'Payments report'],
  ['/owner/reports/waiter-calls/export', 'Waiter calls report'],
  ['/owner/reports/prep-time/export', 'Prep time report'],
]

registerMocks([
  { method: 'POST', pattern: '/owner/audit/export', handler: () => enqueue('Audit log') },
  {
    method: 'GET',
    pattern: '/owner/audit/exports/:id',
    handler: (ctx) => view(JOBS.get(ctx.params.id ?? '') ?? { id: ctx.params.id ?? '', title: 'Audit log', requestedAt: 0 }),
  },
  { method: 'POST', pattern: '/owner/audit/exports/:id/cancel', handler: (ctx) => cancel(ctx.params.id ?? '') },
  { method: 'POST', pattern: '/owner/reports/exports/:id/cancel', handler: (ctx) => cancel(ctx.params.id ?? '') },
  ...REPORT_POSTS.map(([pattern, title]) => ({
    method: 'POST' as const,
    pattern,
    handler: () => enqueue(title),
  })),
  {
    method: 'GET',
    pattern: '/owner/reports/exports/:id',
    handler: (ctx) => view(JOBS.get(ctx.params.id ?? '') ?? { id: ctx.params.id ?? '', title: 'Report', requestedAt: 0 }),
  },
])
