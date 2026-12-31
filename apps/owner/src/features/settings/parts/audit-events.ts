/** Presentational audit-log seed. The owner app has no audit endpoint yet (the only /admin/audit
 * route is the internal Servd-admin tool's), so this tab renders a static, filterable sample.
 *
 * `day` is "days ago" (0 = today), so the date-range filter can select a real window. The first
 * sixteen rows are hand-written for the top of the list (the newest, most realistic events); the rest
 * are generated deterministically from the same people + action templates so the list is long enough
 * to page through for real — the footer count and the page navigation both reflect `AUDIT_EVENTS`,
 * never a fabricated total. */
export interface AuditEvent {
  id: string
  /** Whole days before today (0 = today, 1 = yesterday, …). */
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
} as const

/** The newest events, hand-written so the top of the list reads like a real audit trail. */
const RECENT: AuditEvent[] = [
  { id: 'e1', day: 0, time: '9:52 pm', ...P.tunde, action: 'Refund issued', details: '#SV-2478 · ₦15,750 to card •• 0921', where: 'Register · Lekki' },
  { id: 'e2', day: 0, time: '8:20 pm', ...P.tunde, action: 'Partial refund', details: '#SV-2476 · ₦2,250 · wrong drink', where: 'Register · Lekki' },
  { id: 'e3', day: 0, time: '6:05 pm', ...P.adaeze, action: 'Price changed', details: 'Catfish peppersoup · ₦5,000 → ₦5,500', where: 'Web · Lagos' },
  { id: 'e4', day: 0, time: '2:14 pm', ...P.adaeze, action: 'Staff invited', details: 'Emeka Obi as Kitchen · Ikeja GRA', where: 'Web · Lagos' },
  { id: 'e5', day: 0, time: '11:30 am', ...P.chioma, action: 'Marked sold out', details: 'Goat meat peppersoup', where: 'Register · Lekki' },
  { id: 'e6', day: 1, time: '10:02 pm', ...P.servd, action: 'Payout sent', details: '₦742,180 to GTBank •• 4417', where: 'Automatic' },
  { id: 'e7', day: 1, time: '4:47 pm', ...P.adaeze, action: 'Tax paused', details: 'Lagos consumption tax', where: 'Web · Lagos' },
  { id: 'e8', day: 1, time: '9:15 am', ...P.ibrahim, action: 'Signed in', details: 'Kitchen screen with passcode', where: 'Victoria Island' },
  { id: 'e9', day: 2, time: '9:40 pm', ...P.tunde, action: 'Order cancelled', details: '#SV-2401 · ₦8,500 · guest left', where: 'Register · Lekki' },
  { id: 'e10', day: 2, time: '7:12 pm', ...P.chioma, action: 'Marked sold out', details: 'Point and kill', where: 'Register · Lekki' },
  { id: 'e11', day: 2, time: '3:30 pm', ...P.adaeze, action: 'Menu published', details: 'Dinner menu · 42 items', where: 'Web · Lagos' },
  { id: 'e12', day: 2, time: '10:02 am', ...P.servd, action: 'Payout sent', details: '₦655,940 to GTBank •• 4417', where: 'Automatic' },
  { id: 'e13', day: 3, time: '8:44 pm', ...P.tunde, action: 'Refund issued', details: '#SV-2350 · ₦4,200 to card •• 1180', where: 'Register · Lekki' },
  { id: 'e14', day: 3, time: '1:05 pm', ...P.adaeze, action: 'Role changed', details: 'Chioma Eze · Waiter → Cashier', where: 'Web · Lagos' },
  { id: 'e15', day: 3, time: '9:01 am', ...P.ibrahim, action: 'Signed in', details: 'Kitchen screen with passcode', where: 'Victoria Island' },
  { id: 'e16', day: 3, time: '8:30 am', ...P.adaeze, action: 'Signed in', details: 'MacBook Pro · Chrome', where: 'Web · Lagos' },
]

/** Action → detail templates, so generated rows still read plausibly. `n` seeds the varying numbers. */
const TEMPLATES: ReadonlyArray<{
  who: keyof typeof P
  action: string
  detail: (n: number) => string
  where: string
}> = [
  { who: 'tunde', action: 'Refund issued', detail: (n) => `#SV-${2000 + n} · ₦${(1 + (n % 40)) * 500} to card •• ${1000 + (n % 9000)}`, where: 'Register · Lekki' },
  { who: 'chioma', action: 'Marked sold out', detail: (n) => ['Goat meat peppersoup', 'Point and kill', 'Catfish peppersoup', 'Jollof rice', 'Fried plantain'][n % 5]!, where: 'Register · Lekki' },
  { who: 'adaeze', action: 'Price changed', detail: (n) => `Menu item #${100 + (n % 60)} · ₦${(2 + (n % 20)) * 500} → ₦${(3 + (n % 20)) * 500}`, where: 'Web · Lagos' },
  { who: 'servd', action: 'Payout sent', detail: (n) => `₦${(400 + (n % 500)) * 1000} to GTBank •• 4417`, where: 'Automatic' },
  { who: 'ibrahim', action: 'Signed in', detail: () => 'Kitchen screen with passcode', where: 'Victoria Island' },
  { who: 'tunde', action: 'Order cancelled', detail: (n) => `#SV-${2000 + n} · ₦${(2 + (n % 30)) * 500} · guest left`, where: 'Register · Lekki' },
  { who: 'adaeze', action: 'Menu published', detail: (n) => `${['Dinner', 'Lunch', 'Brunch', 'Drinks'][n % 4]} menu · ${20 + (n % 40)} items`, where: 'Web · Lagos' },
  { who: 'adaeze', action: 'Staff invited', detail: (n) => `New teammate #${n % 50} as ${['Kitchen', 'Cashier', 'Waiter', 'Manager'][n % 4]}`, where: 'Web · Lagos' },
  { who: 'chioma', action: 'Partial refund', detail: (n) => `#SV-${2000 + n} · ₦${(1 + (n % 10)) * 250} · wrong item`, where: 'Register · Lekki' },
  { who: 'adaeze', action: 'Role changed', detail: (n) => `Teammate #${n % 50} · ${['Waiter → Cashier', 'Cashier → Manager', 'Kitchen → Waiter'][n % 3]}`, where: 'Web · Lagos' },
]

const TIMES = ['9:12 am', '10:40 am', '11:58 am', '1:22 pm', '2:47 pm', '4:10 pm', '5:35 pm', '7:04 pm', '8:28 pm', '9:51 pm']

/** How many extra events to synthesise after the hand-written RECENT set. Keeps the list long enough
 * (≈1,200) that paging and the numbered page jumps are real, not a one-page stub. */
const GENERATED_COUNT = 1188

function generate(count: number): AuditEvent[] {
  const out: AuditEvent[] = []
  for (let i = 0; i < count; i++) {
    const t = TEMPLATES[i % TEMPLATES.length]!
    const person = P[t.who]
    // Spread across the last ~12 months, newest first, starting just after the RECENT window.
    // Spread across days 4…360 so every generated row still falls inside the 12-month (365-day)
    // window — the default range then shows the whole log and the footer count matches the page count.
    const day = 4 + Math.floor((i * 356) / count)
    out.push({
      id: `g${i + 1}`,
      day,
      time: TIMES[i % TIMES.length]!,
      person: person.person,
      role: person.role,
      action: t.action,
      details: t.detail(i),
      where: t.where,
    })
  }
  return out
}

export const AUDIT_EVENTS: AuditEvent[] = [...RECENT, ...generate(GENERATED_COUNT)]

/** The real event count — drives the footer label, so it always matches what you can page through. */
export const AUDIT_TOTAL = AUDIT_EVENTS.length
export const AUDIT_PEOPLE = [...new Set(AUDIT_EVENTS.map((e) => e.person))]
export const AUDIT_ACTIONS = [...new Set(AUDIT_EVENTS.map((e) => e.action))].sort()
