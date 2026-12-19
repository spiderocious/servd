/** Presentational audit-log seed. The owner app has no audit endpoint yet (the only /admin/audit
 * route is the internal Servd-admin tool's), so this tab renders a static, filterable sample. */
export interface AuditEvent {
  id: string
  day: number
  time: string
  person: string
  role: string
  action: string
  details: string
  where: string
}

const P = {
  tunde: { person: 'Tunde Bakare', role: 'Manager' },
  adaeze: { person: 'Adaeze Okafor', role: 'Owner' },
  chioma: { person: 'Chioma Eze', role: 'Cashier' },
  servd: { person: 'Servd', role: 'System' },
  ibrahim: { person: 'Ibrahim Musa', role: 'Kitchen' },
}

export const AUDIT_EVENTS: AuditEvent[] = [
  { id: 'e1', day: 4, time: '9:52 pm', ...P.tunde, action: 'Refund issued', details: '#SV-2478 · ₦15,750 to card •• 0921', where: 'Register · Lekki' },
  { id: 'e2', day: 4, time: '8:20 pm', ...P.tunde, action: 'Partial refund', details: '#SV-2476 · ₦2,250 · wrong drink', where: 'Register · Lekki' },
  { id: 'e3', day: 4, time: '6:05 pm', ...P.adaeze, action: 'Price changed', details: 'Catfish peppersoup · ₦5,000 → ₦5,500', where: 'Web · Lagos' },
  { id: 'e4', day: 4, time: '2:14 pm', ...P.adaeze, action: 'Staff invited', details: 'Emeka Obi as Kitchen · Ikeja GRA', where: 'Web · Lagos' },
  { id: 'e5', day: 4, time: '11:30 am', ...P.chioma, action: 'Marked sold out', details: 'Goat meat peppersoup', where: 'Register · Lekki' },
  { id: 'e6', day: 3, time: '10:02 pm', ...P.servd, action: 'Payout sent', details: '₦742,180 to GTBank •• 4417', where: 'Automatic' },
  { id: 'e7', day: 3, time: '4:47 pm', ...P.adaeze, action: 'Tax paused', details: 'Lagos consumption tax', where: 'Web · Lagos' },
  { id: 'e8', day: 3, time: '9:15 am', ...P.ibrahim, action: 'Signed in', details: 'Kitchen screen with passcode', where: 'Victoria Island' },
  { id: 'e9', day: 2, time: '9:40 pm', ...P.tunde, action: 'Order voided', details: '#SV-2401 · ₦8,500 · guest left', where: 'Register · Lekki' },
  { id: 'e10', day: 2, time: '7:12 pm', ...P.chioma, action: 'Marked sold out', details: 'Point and kill', where: 'Register · Lekki' },
  { id: 'e11', day: 2, time: '3:30 pm', ...P.adaeze, action: 'Menu published', details: 'Dinner menu · 42 items', where: 'Web · Lagos' },
  { id: 'e12', day: 2, time: '10:02 am', ...P.servd, action: 'Payout sent', details: '₦655,940 to GTBank •• 4417', where: 'Automatic' },
  { id: 'e13', day: 1, time: '8:44 pm', ...P.tunde, action: 'Refund issued', details: '#SV-2350 · ₦4,200 to card •• 1180', where: 'Register · Lekki' },
  { id: 'e14', day: 1, time: '1:05 pm', ...P.adaeze, action: 'Role changed', details: 'Chioma Eze · Waiter → Cashier', where: 'Web · Lagos' },
  { id: 'e15', day: 1, time: '9:01 am', ...P.ibrahim, action: 'Signed in', details: 'Kitchen screen with passcode', where: 'Victoria Island' },
  { id: 'e16', day: 1, time: '8:30 am', ...P.adaeze, action: 'Signed in', details: 'MacBook Pro · Chrome', where: 'Web · Lagos' },
]

export const AUDIT_TOTAL = 1204
export const AUDIT_PEOPLE = [...new Set(AUDIT_EVENTS.map((e) => e.person))]
export const AUDIT_ACTIONS = [...new Set(AUDIT_EVENTS.map((e) => e.action))].sort()
