import { describe, expect, it } from 'vitest'
import type { GuestCategory } from '../../data/types'
import type { WaiterCall } from '../../data/use-waiter-call'
import type { GuestOrder } from '../../data/use-guest-orders'
import { callCopy, pillLabel, spoken } from './helpers/call-copy'
import { filterMenu } from './helpers/filter-menu'
import { formatElapsed, orderSteps } from './helpers/order-steps'
import { tableDisplayName } from './helpers/table-name'

const baseCall: WaiterCall = {
  phase: 'finding', id: 'c1', reasonId: 'r1', note: '', sentAt: new Date('2026-12-21T12:31:00'), estimateSeconds: 180,
  elapsedSeconds: 22, error: null, waiterName: '', reasonLabel: 'Get the bill', tableLabel: '2', acceptedAt: null, doneAt: null,
}

describe('call status copy (Figma 2036:2063 / 2413 / 2763 / 3108)', () => {
  it('finding: countdown + four steps, no waiter name yet', () => {
    const c = callCopy(baseCall, 'Table 2')
    expect(c.state).toBe('finding')
    expect(c.headline).toBe('Finding you a waiter')
    expect(c.tag).toBe('Table 2 · Get the bill')
    expect(c.seconds).toBe(158)
    expect(c.steps?.map((s) => s.state)).toEqual(['done', 'active', 'pending', 'pending'])
  })

  it('on the way: names the waiter (server-supplied, no pronoun guessed)', () => {
    const c = callCopy({ ...baseCall, phase: 'onTheWay', waiterName: 'Tunde', acceptedAt: new Date('2026-12-21T12:31:20') }, 'Table 2')
    expect(c.headline).toBe('Tunde is on the way')
    expect(c.subtitle).not.toMatch(/\b(he|she)\b/i)
    expect(c.steps?.[1]?.label).toBe('Accepted by Tunde')
    expect(c.steps?.map((s) => s.state)).toEqual(['done', 'done', 'active', 'pending'])
  })

  it('late: counts OVER the estimate, shows the notice and Call again', () => {
    const c = callCopy({ ...baseCall, phase: 'late', elapsedSeconds: 222 }, 'Table 2')
    expect(c.state).toBe('late')
    expect(c.seconds).toBe(42)
    expect(c.notice).toContain('Table 2')
    expect(c.primary?.kind).toBe('again')
    expect(c.canCancel).toBe(true)
  })

  it('arrived: how long it took, Done, no cancel', () => {
    const c = callCopy({ ...baseCall, phase: 'arrived', waiterName: 'Tunde', doneAt: new Date('2026-12-21T12:32:52') }, 'Table 2')
    expect(c.headline).toBe('Tunde is at your table')
    expect(c.subtitle).toContain('Arrived in 1 min 52 sec')
    expect(c.primary?.kind).toBe('done')
    expect(c.canCancel).toBe(false)
  })

  it('floating pill text', () => {
    const c = callCopy({ ...baseCall, phase: 'onTheWay', waiterName: 'Tunde', elapsedSeconds: 96 }, 'Table 2')
    expect(pillLabel(c)).toBe('Tunde is on the way · 01:24')
    expect(spoken(112)).toBe('1 min 52 sec')
    expect(spoken(9)).toBe('9 sec')
  })
})

describe('order timeline', () => {
  const track = (status: string) => ({
    ref: 'R1', status, placedAt: '2026-11-26T12:30:00Z', startedAt: '2026-11-26T12:30:30Z', readyAt: null, paymentState: 'unpaid',
  }) as unknown as GuestOrder['track']
  const order = (phase: GuestOrder['phase'], status: string): GuestOrder => ({ ref: 'R1', number: 1, phase, track: track(status) })

  it('walks placed → preparing (live timer) → ready → served', () => {
    const now = new Date('2026-11-26T12:56:39Z').getTime() // 26:09 after the kitchen started it
    expect(orderSteps(order('incoming', 'incoming'), now).map((s) => s.state)).toEqual(['done', 'pending', 'pending', 'pending'])
    const preparing = orderSteps(order('preparing', 'preparing'), now)
    expect(preparing.map((s) => s.state)).toEqual(['done', 'active', 'pending', 'pending'])
    expect(preparing[1]?.detail).toBe('Time spent: 26:09')
    expect(orderSteps(order('ready', 'ready'), now).map((s) => s.state)).toEqual(['done', 'done', 'active', 'pending'])
    expect(orderSteps(order('served', 'served'), now).map((s) => s.state)).toEqual(['done', 'done', 'done', 'done'])
  })

  it('a voided order collapses to placed → cancelled', () => {
    expect(orderSteps(order('voided', 'voided'), 0).map((s) => s.title)).toEqual(['Order placed', 'Order cancelled'])
  })

  it('formats elapsed time', () => {
    expect(formatElapsed(1_569_000)).toBe('26:09')
    expect(formatElapsed(-5)).toBe('00:00')
  })
})

describe('search + table chip', () => {
  const cats: GuestCategory[] = [
    { id: 'a', name: 'Peppersoups', items: [{ id: '1', name: 'Catfish peppersoup', description: 'Spicy broth', tag: null }, { id: '2', name: 'Goat soup', description: null, tag: 'Hot' }] as GuestCategory['items'] },
    { id: 'b', name: 'Drinks', items: [{ id: '3', name: 'Chapman', description: 'Fruity', tag: null }] as GuestCategory['items'] },
  ]
  it('matches name, description, tag and category; drops empty categories', () => {
    expect(filterMenu(cats, 'catfish').flatMap((c) => c.items.map((i) => i.id))).toEqual(['1'])
    expect(filterMenu(cats, 'spicy')[0]?.items[0]?.id).toBe('1')
    expect(filterMenu(cats, 'hot')[0]?.items[0]?.id).toBe('2')
    expect(filterMenu(cats, 'drinks')).toHaveLength(1)
    expect(filterMenu(cats, 'zzz')).toEqual([])
    expect(filterMenu(cats, '  ')).toBe(cats)
  })
  it('names the table chip', () => {
    expect(tableDisplayName('2')).toBe('Table 2')
    expect(tableDisplayName('T12')).toBe('Table 12')
    expect(tableDisplayName('Window 3')).toBe('Window 3')
    expect(tableDisplayName(undefined)).toBe('')
  })
})
