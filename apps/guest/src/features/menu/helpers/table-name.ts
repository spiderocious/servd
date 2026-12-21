/**
 * The header's table chip text. Owners label tables "2", "T2", "Window 3"…; a bare number or short code
 * reads as "Table 2", anything already descriptive is shown as-is.
 */
export function tableDisplayName(label: string | null | undefined): string {
  const l = (label ?? '').trim()
  if (!l) return ''
  if (/^[A-Za-z]?\d+$/.test(l)) return `Table ${l.replace(/^[A-Za-z]/, '')}`
  return l
}
