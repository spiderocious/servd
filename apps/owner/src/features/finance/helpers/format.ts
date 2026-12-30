/** "22 Dec · 6:10 pm" — the Finance tables' date + time. */
export function dateTimeLabel(iso: string): string {
  const d = new Date(iso)
  const day = d.toLocaleDateString('en-NG', { day: 'numeric', month: 'short' })
  const time = d.toLocaleTimeString('en-NG', { hour: 'numeric', minute: '2-digit', hour12: true }).toLowerCase()
  return `${day} · ${time}`
}

/** "06:00" → "6:00 am". */
export function clockLabel(hhmm: string): string {
  const [h = '6', m = '00'] = hhmm.split(':')
  const hour = Number(h)
  const suffix = hour >= 12 ? 'pm' : 'am'
  return `${hour % 12 === 0 ? 12 : hour % 12}:${m} ${suffix}`
}

/** "GTBank •••• 4821" from a bank name and a masked/plain account number. */
export function accountLabel(bankName: string | undefined, accountNumber: string): string {
  const last4 = accountNumber.replace(/\D/g, '').slice(-4)
  return `${bankName ?? 'Bank account'} •••• ${last4}`
}
