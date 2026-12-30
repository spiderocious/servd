import type { Money } from '@servd/core'

/**
 * AI Snap view/request types, mirroring frontend/src/features/owner/types/{aisnap,upload}.ts. These
 * aren't in `@servd/core` (the screen port owns them). `Money.amount` is MINOR units.
 */

export type AiSnapJobStatus = 'draft' | 'uploaded' | 'extracting' | 'review' | 'published' | 'failed'

/** How the reader got on with one page: ok | not_menu | no_dishes | unreadable (empty until it has run). */
export type AiSnapPageOutcome = '' | 'ok' | 'not_menu' | 'no_dishes' | 'unreadable'

export interface AiSnapPage {
  ref: string
  outcome?: AiSnapPageOutcome
}

export interface AiSnapDish {
  name: string
  price: Money
  confidence: number
  flags: string[]
}

export interface AiSnapCategory {
  name: string
  dishes: AiSnapDish[]
}

export interface AiSnapJobView {
  id: string
  status: AiSnapJobStatus
  sourceImageRefs: string[]
  extracted: AiSnapCategory[]
  publishedItemIds: string[]
  failureReason: string | null
  createdAt: string
  /** The ordered pages (drafts) with each page's read outcome once the job has run. */
  pages: AiSnapPage[]
  menuName?: string
  /** A draft is removed after this time if it is never submitted. */
  expiresAt?: string
}

/** Override for an extracted dish's name/price; field names match the backend's wire tags. */
export interface AiSnapSelection {
  categoryIndex: number
  dishIndex: number
  name?: string
  priceMinor?: number
}

// The presign request/response types (PresignReq/PresignView) now live in @servd/api
// (services/upload-launcher) and are shared with the settings logo upload.
