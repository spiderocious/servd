/**
 * "mm:ss" for a countdown of `ms` milliseconds left (sprint 020 C-02). Rounds UP to the next whole second
 * so the clock never shows 0:00 while a sliver of time is left, and never goes negative. Past an hour it
 * becomes "h:mm:ss" ("1:05:00") instead of an unreadable "65:00".
 */
export function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  const ss = String(s).padStart(2, '0')
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${String(m).padStart(2, '0')}:${ss}`
}
