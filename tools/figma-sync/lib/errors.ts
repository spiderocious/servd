/**
 * Exit codes — the commands (.claude/commands/figma-*.md) branch on these (sprint 018 §5).
 *   0  ok
 *   1  real error (bug, bad config/manifest) — do NOT fall back, report it
 *   2  nothing to do (e.g. the Figma version hasn't changed)
 *   75 blocked (EX_TEMPFAIL) — rate-limited, no/invalid token, timeout → finish the step via the MCP
 */
export const EXIT = { ok: 0, error: 1, nothing: 2, blocked: 75 } as const

/** Thrown when Figma can't be reached right now. Carries what is still needed so the MCP route can finish. */
export class BlockedError extends Error {
  readonly reason: string
  constructor(reason: string, message: string) {
    super(message)
    this.name = 'BlockedError'
    this.reason = reason
  }
}

export class NothingToDo extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'NothingToDo'
  }
}
