/** One CSV cell, quoted when it holds a comma, quote or newline (RFC 4180). */
function cell(v: string): string {
  // Spreadsheet formula injection: a guest or dish named =HYPERLINK(...) would run as a formula in Excel /
  // Sheets. Cells starting with = + - @ (or tab/CR) get a leading apostrophe; plain numbers are left alone.
  const safe = /^[=+\-@\t\r]/.test(v) && Number.isNaN(Number(v)) ? `'${v}` : v
  return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe
}

export function toCsv(rows: ReadonlyArray<ReadonlyArray<string>>): string {
  return rows.map((r) => r.map(cell).join(',')).join('\r\n')
}

/** Saves `text` as a .csv download (client-side; no server round trip). */
export function downloadCsv(filename: string, text: string): void {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
