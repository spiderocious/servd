/**
 * Human label for a menu group's `schedule` (a JSON array string the backend stores verbatim):
 * `[{days:[1,2,3,4,5], start:"11:00", end:"16:00"}]` → "Mon to Fri · 11am to 4pm". An empty / missing /
 * unparseable schedule reads "Always shown". Days are 0=Sun … 6=Sat. Shared by the owner menu header and
 * the guest preview, so both describe a schedule identically.
 */
interface ScheduleWindow {
  days?: number[]
  start?: string
  end?: string
}

const DAY_ABBR = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function clockLabel(hhmm: string): string {
  const [h = '0', m = '00'] = hhmm.split(':')
  const hour = Number(h)
  const suffix = hour >= 12 ? 'pm' : 'am'
  const h12 = hour % 12 === 0 ? 12 : hour % 12
  return m === '00' ? `${h12}${suffix}` : `${h12}:${m}${suffix}`
}

function daysLabel(days: number[]): string {
  const sorted = [...new Set(days)].sort((a, b) => a - b)
  if (sorted.length === 7) return 'Every day'
  const isRun = sorted.every((d, i) => i === 0 || d === (sorted[i - 1] ?? d) + 1)
  if (isRun && sorted.length > 2) {
    return `${DAY_ABBR[sorted[0] ?? 0]} to ${DAY_ABBR[sorted[sorted.length - 1] ?? 0]}`
  }
  if (sorted.length === 2) return `${DAY_ABBR[sorted[0] ?? 0]} and ${DAY_ABBR[sorted[1] ?? 0]}`
  return sorted.map((d) => DAY_ABBR[d] ?? '').join(', ')
}

export function scheduleLabel(schedule: string): string {
  let parsed: ScheduleWindow[] = []
  try {
    const raw: unknown = JSON.parse(schedule || '[]')
    if (Array.isArray(raw)) parsed = raw as ScheduleWindow[]
  } catch {
    return 'Always shown'
  }
  const w = parsed[0]
  if (!w) return 'Always shown'
  const days = Array.isArray(w.days) && w.days.length > 0 ? daysLabel(w.days) : 'Every day'
  const window = w.start && w.end ? ` · ${clockLabel(w.start)} to ${clockLabel(w.end)}` : ''
  return `${days}${window}`
}
