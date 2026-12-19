// Shell-level view types (mirror frontend/src/features/owner/types/settings.ts). Kept app-local —
// these belong to the owner app, not @servd/core. The settings feature will later own the full set;
// the shell only needs the business/branch identity for the restaurant switcher.

export interface BusinessView {
  id: string
  name: string
  slug: string
  type: string | null
  status: string
  timezone: string
  currency: string
  createdAt: string
}

export interface BranchView {
  id: string
  businessId: string
  name: string
  address: string | null
  state: string | null
  lga: string | null
  isDefault: boolean
  status: string
  createdAt: string
}
