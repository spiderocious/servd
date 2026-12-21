/** A short tag for a table label: "Table 8" → "T8", "Terrace 12" → "T12", "VIP room" → "VR", "Bar" → "BA".
 * Sent as the table's optional `tag`, shown on the label tile. */
export function tableTag(label: string): string {
  const clean = label.trim()
  if (!clean) return ''
  const num = /(\d+)\s*$/.exec(clean)
  const first = clean[0]
  if (num && first) return `${first.toUpperCase()}${num[1]}`
  const words = clean.split(/\s+/).filter(Boolean)
  if (words.length > 1) return words.slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('')
  return clean.slice(0, 2).toUpperCase()
}
