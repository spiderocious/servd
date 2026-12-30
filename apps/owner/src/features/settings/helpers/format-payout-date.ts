/** "2 Oct 2026". */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })
}

/** "24 Dec, 4:12 pm". */
export function formatReadyAt(iso: string): string {
  const d = new Date(iso)
  const day = d.toLocaleDateString('en-NG', { day: 'numeric', month: 'short' })
  const time = d.toLocaleTimeString('en-NG', { hour: 'numeric', minute: '2-digit' }).toLowerCase()
  return `${day}, ${time}`
}
