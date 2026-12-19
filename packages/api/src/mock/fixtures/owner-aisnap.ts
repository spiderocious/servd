/**
 * Mock fixtures for the owner **AI Snap** flow (Figma nodes 2300:18865 photos, 2216:17922 processing,
 * 2216:16951 review). AI Snap turns photos of a paper menu into an editable, extracted menu the owner
 * reviews before publishing.
 *
 * Endpoints (relative to `/api/v1`, see `EP.*`):
 *   POST  /owner/uploads                    → PresignView   (FLAG-14 presigned upload; mock storage)
 *   POST  /owner/aisnap/jobs                → AiSnapJobView  (create a job from image refs)
 *   GET   /owner/aisnap/jobs/:id            → AiSnapJobView  (poll a job; mock vision is synchronous,
 *                                                             so the job comes back already `review`)
 *   POST  /owner/aisnap/jobs/:id/publish    → { publishedCount } (publish the chosen dishes)
 *
 * Shape sources mirrored exactly:
 *   - View/request types: frontend/src/features/owner/types/aisnap.ts (AiSnapJobView, AiSnapCategory,
 *     AiSnapDish, PublishAiSnapJobReq, AiSnapSelection) and types/upload.ts (PresignReq, PresignView).
 *     Re-declared locally because the AI Snap screen port owns them — they are NOT in `@servd/core`.
 *     `Money` IS in `@servd/core`, so it's imported; `amount` is MINOR units (the review screen reads
 *     `Number(d.price.amount)` as minor), quoted or numeric.
 *
 * Mock vision provider: synchronous. On job creation we build a representative extracted tree (a real
 * provider would read the uploaded photos; the mock can't, so it returns a fixed believable menu with
 * a couple of genuine low-confidence / no-price flags so the review screen's "needs a check" path and
 * inline price editing are exercised). `publicUrl` uses the backend's `https://mock.blob/...` host so
 * the real upload-launcher skips the PUT (see `uploadToPresignedTarget`).
 */

import type { Money } from '@servd/core'

import { mockError, registerMocks } from '../mock-registry'
import type { MockContext } from '../mock-registry'

// ── Types (mirror frontend/src/features/owner/types/{aisnap,upload}.ts verbatim) ────────────────

interface PresignView {
  uploadUrl: string
  method: string
  headers: Record<string, string>
  objectRef: string
  publicUrl: string
  expiresInSeconds: number
}

type AiSnapJobStatus = 'uploaded' | 'extracting' | 'review' | 'published' | 'failed'

interface AiSnapDish {
  name: string
  price: Money
  confidence: number
  flags: string[]
}

interface AiSnapCategory {
  name: string
  dishes: AiSnapDish[]
}

interface AiSnapJobView {
  id: string
  status: AiSnapJobStatus
  sourceImageRefs: string[]
  extracted: AiSnapCategory[]
  publishedItemIds: string[]
  failureReason: string | null
  createdAt: string
}

interface AiSnapSelection {
  categoryIndex: number
  dishIndex: number
  name?: string
  priceMinor?: number
}

// ── Helpers ──────────────────────────────────────────────────────────────────────────────────

const ngn = (minor: number): Money => ({ amount: minor, currency: 'NGN', currencyCode: 'NGN' })

/** The representative extraction the mock vision provider "reads" from any uploaded photos. */
function buildExtraction(): AiSnapCategory[] {
  return [
    {
      name: 'Peppersoup',
      dishes: [
        { name: 'Catfish peppersoup', price: ngn(450000), confidence: 0.98, flags: [] },
        { name: 'Goat meat peppersoup', price: ngn(500000), confidence: 0.96, flags: [] },
        // No price printed on the menu → flagged so the owner fills it in on review.
        { name: 'Assorted meat peppersoup', price: ngn(0), confidence: 0.71, flags: ['no_price'] },
      ],
    },
    {
      name: 'Rice dishes',
      dishes: [
        { name: 'Jollof rice', price: ngn(300000), confidence: 0.99, flags: [] },
        { name: 'Fried rice', price: ngn(300000), confidence: 0.98, flags: [] },
        { name: 'Ofada rice & stew', price: ngn(420000), confidence: 0.94, flags: [] },
      ],
    },
    {
      name: 'Swallows & soups',
      dishes: [
        { name: 'Pounded yam', price: ngn(200000), confidence: 0.97, flags: [] },
        // The OCR read two things on one line → low confidence, owner should split/confirm.
        { name: 'Egusi / Ogbono / Ewedu', price: ngn(100000), confidence: 0.58, flags: ['low_confidence'] },
      ],
    },
    {
      name: 'Small chops',
      dishes: [
        { name: 'Peppered gizzard', price: ngn(250000), confidence: 0.95, flags: [] },
        { name: 'Puff puff (6)', price: ngn(80000), confidence: 0.96, flags: [] },
        { name: 'Samosa (4)', price: ngn(120000), confidence: 0.95, flags: [] },
        { name: 'Spring rolls (4)', price: ngn(120000), confidence: 0.95, flags: [] },
      ],
    },
    {
      name: 'Drinks',
      dishes: [
        { name: 'Chapman', price: ngn(150000), confidence: 0.98, flags: [] },
        { name: 'Zobo', price: ngn(100000), confidence: 0.98, flags: [] },
        { name: 'Soft drink', price: ngn(50000), confidence: 0.98, flags: [] },
        { name: 'Water (75cl)', price: ngn(40000), confidence: 0.98, flags: [] },
      ],
    },
  ]
}

// ── In-memory job store (per page load) ────────────────────────────────────────────────────────

const JOBS = new Map<string, AiSnapJobView>()
let jobSeq = 0

// ── Handlers ─────────────────────────────────────────────────────────────────────────────────

function presignUpload(ctx: MockContext): PresignView {
  const body = (ctx.body ?? {}) as { kind?: string; filename?: string }
  const kind = body.kind ?? 'aisnap'
  const key = `${kind}/${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
  return {
    uploadUrl: `https://mock.blob/${key}?upload=1`,
    method: 'PUT',
    headers: {},
    objectRef: key,
    publicUrl: `https://mock.blob/${key}`,
    expiresInSeconds: 900,
  }
}

function createJob(ctx: MockContext): AiSnapJobView {
  const body = (ctx.body ?? {}) as { imageRefs?: string[] }
  const imageRefs = Array.isArray(body.imageRefs) ? body.imageRefs : []
  jobSeq += 1
  const job: AiSnapJobView = {
    id: `aisnap_${jobSeq}_${Date.now()}`,
    // The mock vision provider is synchronous, so the job is already ready to review.
    status: 'review',
    sourceImageRefs: imageRefs,
    extracted: buildExtraction(),
    publishedItemIds: [],
    failureReason: null,
    createdAt: new Date().toISOString(),
  }
  JOBS.set(job.id, job)
  return job
}

function getJob(ctx: MockContext): AiSnapJobView {
  const job = JOBS.get(ctx.params.id ?? '')
  if (!job) {
    throw mockError({
      status: 404,
      code: 'SV-AISNAP-ERR-0404',
      message: 'That AI Snap job no longer exists. Start again from your photos.',
    })
  }
  return job
}

function publishJob(ctx: MockContext): { publishedCount: number; publishedItemIds: string[] } {
  const job = JOBS.get(ctx.params.id ?? '')
  if (!job) {
    throw mockError({
      status: 404,
      code: 'SV-AISNAP-ERR-0404',
      message: 'That AI Snap job no longer exists. Start again from your photos.',
    })
  }
  const body = (ctx.body ?? {}) as { selections?: AiSnapSelection[] }
  const selections = Array.isArray(body.selections) ? body.selections : []
  const ids = selections.map((_, i) => `item_aisnap_${job.id}_${i}`)
  job.status = 'published'
  job.publishedItemIds = ids
  return { publishedCount: ids.length, publishedItemIds: ids }
}

registerMocks([
  { method: 'POST', pattern: '/owner/uploads', handler: presignUpload },
  { method: 'POST', pattern: '/owner/aisnap/jobs', handler: createJob },
  { method: 'GET', pattern: '/owner/aisnap/jobs/:id', handler: getJob },
  { method: 'POST', pattern: '/owner/aisnap/jobs/:id/publish', handler: publishJob },
])

export {}
