/** Human-friendly relative date for the Customers section: "Today", "Yesterday", else "27 Dec" (or
 * "27 Dec 2025" when it's a prior year). Pure; takes an ISO string. */
export function formatWhen(iso: string): string {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '—'

  const now = new Date()
  const startOf = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime()
  const dayMs = 86_400_000
  const diffDays = Math.round((startOf(now) - startOf(d)) / dayMs)

  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'

  const sameYear = d.getFullYear() === now.getFullYear()
  return d.toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    ...(sameYear ? {} : { year: 'numeric' }),
  })
}

/** "Today, 7:46 PM" style — a relative day plus the clock time, for the detail header's last-order tile. */
export function formatWhenTime(iso: string): string {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '—'
  const time = d.toLocaleTimeString('en-NG', { hour: 'numeric', minute: '2-digit' })
  return `${formatWhen(iso)}, ${time}`
}
