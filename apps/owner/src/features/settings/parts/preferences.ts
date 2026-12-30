/**
 * The canonical owner **preferences** shape — one flat object round-tripped through
 * `GET/PUT /owner/business/settings` (EP.OWNER_BUSINESS_SETTINGS). The backend owns a typed schema:
 * on write it starts from defaults and DROPS unknown keys, so every tab that saves MUST send the
 * WHOLE flat object (merge-then-PUT), never a partial — otherwise untouched keys reset to default.
 *
 * Because three tabs bind this object (Preferences, Security's "Staff and register", Taxes' "Tax
 * display"), the shape + defaults live HERE so no tab's save can silently clobber another tab's keys.
 *
 * The RESPONSE envelope is { businessId, settings: {…this…}, updatedAt }; the REQUEST body is this
 * bare object at the top level. See [[servd-owner-backend-gaps]] #30.
 */

export interface OwnerPrefs {
  // Order alerts (cosmetic today, stored faithfully)
  sound: boolean
  soundName: string
  repeat: boolean
  flagLate: boolean
  lateAfter: string // minutes, as a display string
  // Kitchen
  autoAccept: boolean
  printTicket: boolean
  prepTime: string // target prep time, human string (backs reports Avg-prep card + late flag)
  showPrep: boolean
  // Guest menu
  tips: boolean
  defaultTip: number // clamped 5|10|15 server-side
  showSoldOut: boolean
  // Email notifications (cosmetic today)
  emails: { daily: boolean; weekly: boolean; payouts: boolean; news: boolean }
  // Staff & register — business-wide prefs (rendered on the Security tab per Figma); storage live,
  // enforcement is a backend fast-follow.
  managerApprovalForRefunds: boolean
  lockRegisterWhenIdle: boolean
  newDeviceAlerts: boolean
  // Payout settings (C-08) — stored; scheduler / approver gating are a backend fast-follow
  autoPayouts: boolean
  payoutSchedule: string // daily_6am | weekdays_6am | weekly_mon_6am
  minPayout: number // naira
  managersCanRequestPayouts: boolean
  payoutApprover: string // owners_only | owners_and_managers
  payoutAlerts: boolean
  // Tax display (#29) — business-wide (rendered on the Taxes tab)
  showPricesWithTaxIncluded: boolean
  roundTaxToNearestNaira: boolean
  printTaxNumbersOnReceipts: boolean
}

export const DEFAULT_PREFS: OwnerPrefs = {
  sound: true,
  soundName: 'Bell',
  repeat: true,
  flagLate: true,
  lateAfter: '25',
  autoAccept: false,
  printTicket: true,
  prepTime: '20 mins',
  showPrep: true,
  tips: true,
  defaultTip: 10,
  showSoldOut: true,
  emails: { daily: true, weekly: true, payouts: true, news: false },
  managerApprovalForRefunds: false,
  lockRegisterWhenIdle: false,
  newDeviceAlerts: false,
  autoPayouts: true,
  payoutSchedule: 'daily_6am',
  minPayout: 5000,
  managersCanRequestPayouts: true,
  payoutApprover: 'owners_only',
  payoutAlerts: true,
  showPricesWithTaxIncluded: false,
  roundTaxToNearestNaira: false,
  printTaxNumbersOnReceipts: false,
}

/** Merge a stored (partial) settings blob onto the defaults, so every key is always present. */
export function mergePrefs(stored: unknown): OwnerPrefs {
  const s = (stored ?? {}) as Partial<OwnerPrefs>
  return {
    ...DEFAULT_PREFS,
    ...s,
    emails: { ...DEFAULT_PREFS.emails, ...(s.emails ?? {}) },
  }
}
