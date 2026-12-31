import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import type { Money } from '@servd/core'
import type { OrderStatus, OrderView } from '../types/orders'
import { OrderBoardCard } from './order-board-card'

const money = (minor: number): Money => ({ amount: minor, currency: 'NGN', currencyCode: 'NGN' })
const NOW = new Date('2026-12-31T08:00:00.000Z').getTime()

function order(status: OrderStatus, startedMsAgo: number | null, prepTarget = 20): OrderView {
  return {
    id: 'o1', ref: 'SV-4NGW37', branchId: 'b', tableId: 't1', sessionId: null,
    status, paymentState: 'unpaid', paymentMode: 'cash',
    subtotal: money(3_010_000), discount: money(0), serviceCharge: money(0), taxTotal: money(0), total: money(3_010_000),
    prepTargetMinutes: prepTarget, note: null, guestName: 'Tariq',
    lines: [],
    placedAt: new Date(NOW - 5 * 60_000).toISOString(),
    startedAt: startedMsAgo == null ? null : new Date(NOW - startedMsAgo).toISOString(),
    readyAt: null, servedAt: null, voidedAt: null,
  }
}

function renderCard(o: OrderView, over: { tableLabel?: string; tableSerial?: string } = {}) {
  const noop = () => undefined
  return render(
    <MemoryRouter>
      <OrderBoardCard
        order={o}
        tableLabel={over.tableLabel ?? 'Tamberma'}
        tableSerial={over.tableSerial ?? '2'}
        now={NOW}
        busy={false}
        onStart={noop} onMarkReady={noop} onMarkServed={noop} onAddTime={noop}
        onVoid={noop} onView={noop} onCollectCash={noop}
      />
    </MemoryRouter>,
  )
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] })
  vi.setSystemTime(NOW)
})
afterEach(() => vi.useRealTimers())

describe('OrderBoardCard · countdown (C-02)', () => {
  it('shows a mm:ss countdown and ticks every second', () => {
    renderCard(order('preparing', 60_000)) // started 1 min ago, 20 min target → 19:00 left
    expect(screen.getByLabelText('19:00 left')).toHaveTextContent('19:00')
    act(() => { vi.advanceTimersByTime(1000) })
    expect(screen.getByLabelText('18:59 left')).toHaveTextContent('18:59')
    act(() => { vi.advanceTimersByTime(60_000) })
    expect(screen.getByLabelText('17:59 left')).toBeInTheDocument()
  })

  it('hands over to the red "Paused" state the moment the countdown reaches zero', () => {
    renderCard(order('preparing', 20 * 60_000 - 2_000)) // 2s left
    expect(screen.getByLabelText('00:02 left')).toBeInTheDocument()
    expect(screen.queryByText(/Paused/)).not.toBeInTheDocument()
    act(() => { vi.advanceTimersByTime(2_000) })
    expect(screen.getByText(/Paused · 1 min over/)).toBeInTheDocument()
    expect(screen.queryByLabelText(/left$/)).not.toBeInTheDocument()
    expect(screen.getByRole('alert')).toHaveTextContent(/passed its 20 min prep time/)
  })

  it('counts whole minutes over once past the target', () => {
    renderCard(order('preparing', 23 * 60_000 + 30_000)) // 3:30 over
    expect(screen.getByText(/Paused · 3 mins over/)).toBeInTheDocument()
  })

  it('does not run a countdown for non-preparing orders', () => {
    renderCard(order('incoming', null))
    expect(screen.getByText('New order')).toBeInTheDocument()
    expect(screen.queryByLabelText(/left$/)).not.toBeInTheDocument()
  })

  it('stops ticking when unmounted (no leaked interval)', () => {
    const { unmount } = renderCard(order('preparing', 60_000))
    expect(vi.getTimerCount()).toBe(1)
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
})

describe('OrderBoardCard · table tile (A-03)', () => {
  it('shows the serial number, never the table name, in the tile', () => {
    const { container } = renderCard(order('incoming', null), { tableLabel: 'Tamberma', tableSerial: '2' })
    const tile = container.querySelector('span[aria-hidden="true"]') as HTMLElement
    expect(tile).toHaveTextContent('2')
    expect(tile).not.toHaveTextContent('Tamberma')
    expect(tile.querySelector('svg')).not.toBeNull() // the table icon
    // …while the name is still readable in the header.
    expect(screen.getByText('Tamberma')).toBeInTheDocument()
  })

  it('shows a dash for an order with no table', () => {
    const { container } = renderCard(order('incoming', null), { tableLabel: 'No table', tableSerial: '–' })
    expect((container.querySelector('span[aria-hidden="true"]') as HTMLElement)).toHaveTextContent('–')
  })
})

describe('OrderBoardCard · cancel wording (C-01)', () => {
  it.each(['incoming', 'preparing'] as const)('says "Cancel order", not "Void", on a %s order', (status) => {
    renderCard(order(status, status === 'preparing' ? 60_000 : null))
    expect(screen.getByRole('button', { name: 'Cancel order' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /void/i })).not.toBeInTheDocument()
  })
})
