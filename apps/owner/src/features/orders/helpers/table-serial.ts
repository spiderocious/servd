/**
 * The short serial shown in the Orders card's TABLE tile (sprint 020 A-03). The tile is a fixed 52px box,
 * so it can never carry a table NAME ("Tamberma", "Window seat") — it carries a number:
 * 1. the number in the label when there is one ("Table 04" → "4", "T12" → "12"); the LAST digit run wins
 *    ("Table 2 · Patio 3" → "3"), capped to 3 digits so "Table 2024" can't overflow;
 * 2. otherwise the table's 1-based position in the branch's tables by creation order, so a named table
 *    still gets a stable, unique serial;
 * 3. "–" when the order has no table (or the table isn't in the list).
 */
export interface SerialTable {
  id: string
  label: string
  createdAt: string
}

export function tableSerial(tableId: string | null, tables: readonly SerialTable[]): string {
  if (!tableId) return '–'
  const table = tables.find((t) => t.id === tableId)
  if (!table) return '–'
  const runs = table.label.match(/\d+/g)
  if (runs && runs.length > 0) {
    const last = runs[runs.length - 1] ?? ''
    return String(Number(last)).slice(-3)
  }
  const ordered = [...tables].sort(
    (a, b) => a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id),
  )
  return String(ordered.findIndex((t) => t.id === tableId) + 1)
}
