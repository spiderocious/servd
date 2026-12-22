import { useCallback, useEffect, useMemo, useState } from 'react'
import { apiClient, demoGuestMenu, EP } from '@servd/api'
import { ApiError, parseMoneyAmount } from '@servd/core'
import type { GuestCategory, GuestItem, GuestMenuEntry, GuestMenuView, GuestSide, GuestVariation } from './types'

export type MenuItem = GuestItem
export type Variation = GuestVariation
export type Side = GuestSide

const NAIRA = new Intl.NumberFormat('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** Minor units → major, as a plain number for display-only cart arithmetic (never sent back — the
 * server recomputes and freezes real totals). */
function toMajor(minor: bigint): number {
  return Number(minor) / 100
}

/** ₦43,580.77 */
export const formatNaira = (n: number): string => `₦${NAIRA.format(n)}`

export function variationsFor(item: MenuItem): Variation[] {
  return (item.variations ?? []).filter((v) => v.price !== null)
}

export function sidesFor(item: MenuItem): Side[] {
  return item.sides ?? []
}

/** Display price for the menu grid/popular cards: base price, or the lowest-priced variation. */
export function displayPrice(item: MenuItem): number {
  if (item.basePrice) return toMajor(parseMoneyAmount(item.basePrice.amount))
  if (item.fromPrice) return toMajor(parseMoneyAmount(item.fromPrice.amount))
  return 0
}

export function variationPrice(v: Variation): number | null {
  return v.price ? toMajor(parseMoneyAmount(v.price.amount)) : null
}

export function sidePrice(s: Side): number {
  return toMajor(parseMoneyAmount(s.price.amount))
}

export function unitPrice(item: MenuItem, variationId: string | null, sideIds: string[]): number {
  const base = item.basePrice ? toMajor(parseMoneyAmount(item.basePrice.amount)) : 0
  const variation = (item.variations ?? []).find((v) => v.id === variationId)
  const vPrice = variation?.price ? toMajor(parseMoneyAmount(variation.price.amount)) : 0
  const sides = (item.sides ?? []).filter((s) => sideIds.includes(s.id))
  const sidesTotal = sides.reduce((sum, s) => sum + toMajor(parseMoneyAmount(s.price.amount)), 0)
  // No variations → prices from basePrice; uses variations → from the chosen variation (basePrice
  // is null in that case per the wire contract).
  return (item.basePrice ? base : vPrice) + sidesTotal
}

/** Why a menu load failed — drives which recovery actions the error screen offers:
 *  - `not-found`: the code doesn't match a table (invalid/expired/typo) → re-enter or re-scan the code.
 *  - `network`: the request itself failed (offline, server down, CORS) → the code may be fine → retry. */
export type MenuErrorKind = 'not-found' | 'no-menu' | 'network'

type MenuState =
  | { status: 'loading' }
  | { status: 'error'; kind: MenuErrorKind; message: string }
  | { status: 'ready'; menu: GuestMenuView }

export interface UseMenuOptions {
  /** Render the demo storefront from local fixture data — no backend call, works on any build. */
  demo?: boolean
}

export function useMenu(tableToken: string | undefined, options: UseMenuOptions = {}) {
  const demo = options.demo ?? false
  const [state, setState] = useState<MenuState>({ status: 'loading' })
  // Bumped by `reload()` to re-run the fetch effect — lets the error state offer a Try-again that
  // actually re-requests the menu (a guest on a flaky connection can't easily hard-reload a QR page).
  const [reloadKey, setReloadKey] = useState(0)
  const reload = useCallback(() => setReloadKey((k) => k + 1), [])

  useEffect(() => {
    // Demo table: render the UI from local fixture data, no backend, independent of USE_MOCK.
    if (demo) {
      setState({ status: 'ready', menu: demoGuestMenu() as GuestMenuView })
      return
    }
    if (!tableToken) {
      setState({
        status: 'error',
        kind: 'not-found',
        message: 'We couldn’t find a table for that code. Scan the QR code again or re-enter the code.',
      })
      return
    }
    let cancelled = false
    setState({ status: 'loading' })
    apiClient
      .get<GuestMenuView>(EP.GUEST_MENU(tableToken), { skipAuth: true })
      .then((menu) => {
        if (!cancelled) setState({ status: 'ready', menu })
      })
      .catch((err: unknown) => {
        if (cancelled) return
        // Distinguish "this code is wrong" (re-enter/re-scan) from "we couldn't reach the server" (retry).
        // The backend NEVER 404s a bad guest token — by design it returns 403 forbidden
        // (SV-MENU-ERR-0005, "This table's menu link isn't active.") for any invalid/expired/inactive
        // token, so a bad code and a real-but-inactive one are indistinguishable (anti-enumeration).
        // So a forbidden/bad-token response is a "wrong code", NOT a connection problem — map it to
        // not-found (re-scan/re-enter), never the network/retry arm (whose retry would just loop).
        // SV-MENU-ERR-0004 is a DISTINCT case from a bad token: the table is valid, but the
        // restaurant hasn't published a live menu yet. Don't tell the guest their code is wrong
        // (it isn't) and don't send them into the network/retry loop — say the menu isn't ready.
        // SV-MENU-ERR-0008: the table's menus are live but none is being served at this moment (outside
        // every schedule window) — tell the guest to come back / ask staff, not that their code is wrong.
        if (err instanceof ApiError && err.code === 'SV-MENU-ERR-0008') {
          setState({
            status: 'error',
            kind: 'no-menu',
            message: 'The menu isn’t being served right now. Please check again later, or ask a member of staff.',
          })
          return
        }
        if (err instanceof ApiError && err.code === 'SV-MENU-ERR-0004') {
          setState({
            status: 'error',
            kind: 'no-menu',
            message:
              "This restaurant hasn’t published its menu yet. Please check with a member of staff.",
          })
          return
        }
        const notFound =
          err instanceof ApiError &&
          (err.isNotFound() || err.isForbidden() || err.code === 'SV-MENU-ERR-0005' || err.status === 404)
        if (notFound) {
          setState({
            status: 'error',
            kind: 'not-found',
            message: 'That table code isn’t valid. It may have expired — scan the QR code again or re-enter the code.',
          })
        } else {
          setState({
            status: 'error',
            kind: 'network',
            message: 'We couldn’t load the menu. Check your connection and try again.',
          })
        }
      })
    return () => {
      cancelled = true
    }
  }, [tableToken, reloadKey, demo])

  // Every menu visible at this table now. Older servers (and the demo fixture) only send the legacy
  // single-menu fields, which become a one-entry list.
  const menus: GuestMenuEntry[] = useMemo(() => {
    if (state.status !== 'ready') return []
    const m = state.menu
    return m.menus && m.menus.length > 0 ? m.menus : [{ menuGroup: m.menuGroup, schedule: '[]', categories: m.categories }]
  }, [state])

  // Items from ALL menus: the basket can hold dishes from different menus.
  const items = useMemo(() => {
    const map = new Map<string, MenuItem>()
    for (const menu of menus) for (const category of menu.categories) for (const item of category.items) map.set(item.id, item)
    return map
  }, [menus])

  const getItem = useCallback(
    (id: string): MenuItem => {
      const item = items.get(id)
      if (!item) throw new Error(`Unknown menu item: ${id}`)
      return item
    },
    [items],
  )

  const categories: GuestCategory[] = menus[0]?.categories ?? []
  const popular = useMemo(() => categories.flatMap((c) => c.items).filter((i) => i.popular), [categories])

  return {
    status: state.status,
    errorMessage: state.status === 'error' ? state.message : null,
    errorKind: state.status === 'error' ? state.kind : null,
    business: state.status === 'ready' ? state.menu.business : null,
    table: state.status === 'ready' ? (state.menu.table ?? null) : null,
    currency: state.status === 'ready' ? state.menu.currency : 'NGN',
    requireGuestName: state.status === 'ready' && state.menu.requireGuestName === true,
    menus,
    categories,
    popular,
    getItem,
    hasItem: (id: string) => items.has(id),
    reload,
  }
}

/* ── Cart (localStorage, per table token) ──────────────────────────────────────────────────────── */

export interface CartLine {
  key: string
  itemId: string
  variationId: string
  sideIds: string[]
  qty: number
}

interface CartState {
  lines: CartLine[]
  note: string
}

const STORAGE_KEY_PREFIX = 'servd.menu.cart.'
const EMPTY: CartState = { lines: [], note: '' }

function storageKey(tableToken: string) {
  return `${STORAGE_KEY_PREFIX}${tableToken}`
}

function load(tableToken: string): CartState {
  try {
    const raw = window.localStorage.getItem(storageKey(tableToken))
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw) as CartState
    return { note: parsed.note ?? '', lines: parsed.lines ?? [] }
  } catch {
    return EMPTY
  }
}

const lineKey = (itemId: string, variationId: string, sideIds: string[]) =>
  [itemId, variationId, [...sideIds].sort().join('+')].join('|')

export function describeLine(line: CartLine, getItem: (id: string) => MenuItem) {
  const item = getItem(line.itemId)
  const variation = variationsFor(item).find((v) => v.id === line.variationId)
  const sides = sidesFor(item).filter((s) => line.sideIds.includes(s.id))
  return {
    item,
    options: [variation?.label, ...sides.map((s) => s.label)].filter(Boolean).join(', '),
    total: unitPrice(item, line.variationId, line.sideIds) * line.qty,
  }
}

/**
 * The guest basket, persisted per table token. It is loaded AS SAVED: the menu usually hasn't arrived
 * yet on a refresh, so filtering by `hasItem` at load time threw away every saved line. Instead, once
 * `ready` (the menu has loaded) lines whose dish no longer exists are pruned, and totals are only
 * computed from dishes that exist — so a refresh keeps the basket.
 */
export function useCart(
  tableToken: string | undefined,
  getItem: (id: string) => MenuItem,
  hasItem: (id: string) => boolean,
  ready = true,
) {
  const [state, setState] = useState<CartState>(() => (tableToken ? load(tableToken) : EMPTY))

  // Menu loaded: drop saved lines for dishes that were removed/renamed since.
  useEffect(() => {
    if (!ready) return
    setState((s) => {
      const lines = s.lines.filter((l) => hasItem(l.itemId))
      return lines.length === s.lines.length ? s : { ...s, lines }
    })
  }, [ready])

  useEffect(() => {
    if (!tableToken) return
    window.localStorage.setItem(storageKey(tableToken), JSON.stringify(state))
  }, [state, tableToken])

  const add = useCallback((itemId: string, variationId: string, sideIds: string[], qty: number) => {
    const key = lineKey(itemId, variationId, sideIds)
    setState((s) => {
      const existing = s.lines.find((l) => l.key === key)
      const lines = existing
        ? s.lines.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
        : [...s.lines, { key, itemId, variationId, sideIds, qty }]
      return { ...s, lines }
    })
  }, [])

  const setQty = useCallback((key: string, qty: number) => {
    setState((s) => ({
      ...s,
      lines: qty <= 0 ? s.lines.filter((l) => l.key !== key) : s.lines.map((l) => (l.key === key ? { ...l, qty } : l)),
    }))
  }, [])

  const setNote = useCallback((note: string) => setState((s) => ({ ...s, note })), [])
  const clear = useCallback(() => setState(EMPTY), [])

  const totals = useMemo(() => {
    const known = ready ? state.lines.filter((l) => hasItem(l.itemId)) : []
    const subtotal = known.reduce((sum, l) => sum + describeLine(l, getItem).total, 0)
    return { count: state.lines.reduce((n, l) => n + l.qty, 0), subtotal }
  }, [state.lines, getItem, ready])

  return { lines: state.lines, note: state.note, ...totals, add, setQty, setNote, clear }
}

export type Cart = ReturnType<typeof useCart>
