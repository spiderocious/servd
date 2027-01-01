/** One row of the Audit log table (built from GET /owner/audit by `useAuditLog`). */
export interface AuditEvent {
  id: string
  /** Whole days before today (0 = today, 1 = yesterday, …). */
  day: number
  time: string
  person: string
  role: string
  action: string
  details: string
  where: string
}
