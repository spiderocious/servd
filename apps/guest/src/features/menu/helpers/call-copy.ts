import type { WaiterCallAction, WaiterCallState, WaiterCallStep } from '@servd/ui'
import type { WaiterCall } from '../../../data/use-waiter-call'

/** "12:31 pm" */
export function clockTime(d: Date | null): string | undefined {
  return d ? d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }).toLowerCase() : undefined
}

/** 112s → "1 min 52 sec" (the "Arrived in …" line). */
export function spoken(seconds: number): string {
  const s = Math.max(0, Math.round(seconds))
  const m = Math.floor(s / 60)
  return m > 0 ? `${m} min ${s % 60} sec` : `${s} sec`
}

export interface CallCopy {
  state: WaiterCallState
  tag: string
  headline: string
  subtitle: string
  seconds: number
  totalSeconds: number
  steps?: WaiterCallStep[]
  notice?: string
  primary?: Omit<WaiterCallAction, 'onClick'> & { kind: 'again' | 'done' }
  canCancel: boolean
}

/**
 * Everything the status card shows, derived from the live call — the Figma copy for each of the four
 * states. `tableName` is the header chip text ("Table 2"); the waiter's name comes from the server (a
 * neutral "A waiter" until someone accepts), so no pronoun is ever guessed.
 */
export function callCopy(call: WaiterCall, tableName: string): CallCopy {
  const table = tableName || 'your table'
  const name = call.waiterName || 'A waiter'
  const tag = [tableName, call.reasonLabel].filter(Boolean).join(' · ') || 'Waiter call'
  const total = call.estimateSeconds || 180
  const left = Math.max(0, total - call.elapsedSeconds)
  const base = { tag, totalSeconds: total }

  if (call.phase === 'arrived') {
    const took = call.doneAt && call.sentAt ? (call.doneAt.getTime() - call.sentAt.getTime()) / 1000 : call.elapsedSeconds
    return {
      ...base,
      state: 'arrived',
      headline: `${name} is at your table`,
      subtitle: `Arrived in ${spoken(took)}. Need anything else? You can call again any time.`,
      seconds: 0,
      primary: { label: 'Done', kind: 'done' },
      canCancel: false,
    }
  }
  if (call.phase === 'late') {
    return {
      ...base,
      state: 'late',
      headline: 'Taking longer than usual',
      subtitle: 'It’s a busy evening on the floor.',
      seconds: Math.max(0, call.elapsedSeconds - total),
      notice: `We’ve flagged ${tableName || 'your table'} to the manager on duty so someone gets to you soon.`,
      primary: { label: 'Call again', bell: true, kind: 'again' },
      canCancel: true,
    }
  }
  if (call.phase === 'onTheWay') {
    return {
      ...base,
      state: 'on_the_way',
      headline: `${name} is on the way`,
      subtitle: call.reasonLabel ? `Heading to ${table} about “${call.reasonLabel}”.` : `Heading to ${table}.`,
      seconds: left,
      steps: [
        { label: 'Request sent', subtitle: clockTime(call.sentAt), state: 'done' },
        { label: `Accepted by ${call.waiterName || 'a waiter'}`, subtitle: clockTime(call.acceptedAt), state: 'done' },
        { label: 'On the way', subtitle: `Heading to ${table}`, state: 'active' },
        { label: 'At your table', state: 'pending' },
      ],
      canCancel: true,
    }
  }
  return {
    ...base,
    state: 'finding',
    headline: 'Finding you a waiter',
    subtitle: 'Your request is with the floor team. Keep browsing, we’ll update you here.',
    seconds: left,
    steps: [
      { label: 'Request sent', subtitle: clockTime(call.sentAt), state: 'done' },
      { label: 'Waiting for a waiter', subtitle: 'Usually under 30 seconds', state: 'active' },
      { label: 'On the way', state: 'pending' },
      { label: 'At your table', state: 'pending' },
    ],
    canCancel: true,
  }
}

/** The floating pill's text, e.g. "Tunde is on the way · 01:24". */
export function pillLabel(copy: CallCopy): string {
  const clock = `${String(Math.floor(copy.seconds / 60)).padStart(2, '0')}:${String(copy.seconds % 60).padStart(2, '0')}`
  if (copy.state === 'arrived') return copy.headline
  if (copy.state === 'late') return `Still on the way · +${clock}`
  return `${copy.headline} · ${clock}`
}
