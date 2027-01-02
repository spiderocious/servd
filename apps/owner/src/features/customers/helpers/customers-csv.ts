import { formatMoneyWhole } from '@servd/core'
import type { CustomerRow } from '../types/customers'
import { formatWhen } from './format-when'

/** One CSV cell, quoted when it holds a comma, quote or newline (RFC 4180). */
function cell(v: string): string {
  // Spreadsheet formula injection: a guest or dish named =HYPERLINK(...) would run as a formula in Excel /
  // Sheets. Cells starting with = + - @ (or tab/CR) get a leading apostrophe; plain numbers are left alone.
  const safe = /^[=+\-@\t\r]/.test(v) && Number.isNaN(Number(v)) ? `'${v}` : v
  return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe
}

function toCsv(rows: ReadonlyArray<ReadonlyArray<string>>): string {
  return rows.map((r) => r.map(cell).join(',')).join('\r\n')
}

/** Download the current Customers list as a CSV (client-side; acts on the loaded page). */
export function downloadCustomersCsv(customers: ReadonlyArray<CustomerRow>): void {
  if (customers.length === 0) return
  const header = ['Customer', 'Phone', 'Orders', 'Total spent', 'Status', 'Last order']
  const body = customers.map((c) => [
    c.name || '—',
    c.phone,
    String(c.visits),
    formatMoneyWhole(c.totalSpent),
    c.status === 'returning' ? 'Returning' : 'New',
    formatWhen(c.lastOrder),
  ])
  const text = toCsv([header, ...body])

  const url = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'customers.csv'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
