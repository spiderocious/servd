import type { Money } from '@servd/core'

/**
 * AI Snap view/request types, mirroring frontend/src/features/owner/types/{aisnap,upload}.ts. These
 * aren't in `@servd/core` (the screen port owns them). `Money.amount` is MINOR units.
 */

export type AiSnapJobStatus = 'uploaded' | 'extracting' | 'review' | 'published' | 'failed'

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
}

/** Override for an extracted dish's name/price; field names match the backend's wire tags. */
export interface AiSnapSelection {
  categoryIndex: number
  dishIndex: number
  name?: string
  priceMinor?: number
}

/** POST /owner/uploads request (FLAG-14). */
export interface PresignReq {
  kind: string
  contentType: string
  filename: string
}

/** POST /owner/uploads response. */
export interface PresignView {
  uploadUrl: string
  method: string
  headers: Record<string, string>
  objectRef: string
  publicUrl: string
  expiresInSeconds: number
}
