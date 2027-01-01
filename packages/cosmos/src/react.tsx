import { cloneElement, createContext, isValidElement, useContext, useMemo } from 'react'
import type { ReactNode } from 'react'
import type { PermKey } from './catalogue.generated'
import { decide } from './decide'
import type { Access, Features } from './decide'
import { PermSet } from './set'

interface CosmosValue {
  held: PermSet
  features: Features
}
const Ctx = createContext<CosmosValue>({ held: new PermSet([]), features: undefined })

/** Provides what the signed-in person holds (and the plan's features) to every control below. */
export function CosmosProvider({
  permissions,
  features,
  children,
}: {
  permissions: readonly string[]
  features?: Features
  children: ReactNode
}) {
  const value = useMemo(() => ({ held: new PermSet(permissions), features }), [permissions, features])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

/** The decision for one permission: allowed?, and how a refused control should look. */
export function useAccess(k: PermKey): Access {
  const { held, features } = useContext(Ctx)
  return decide(held, k, features)
}

export function useCan(k: PermKey): boolean {
  return useAccess(k).allowed
}

/** True if the person may use at least one of the permissions (a screen served by several). */
export function useCanAny(ks: readonly PermKey[]): boolean {
  const { held, features } = useContext(Ctx)
  return ks.some((k) => decide(held, k, features).allowed)
}

/** Everything the person holds, for building a menu or a tab list. */
export function useHeld(): PermSet {
  return useContext(Ctx).held
}

/**
 * Gate one control by permission, honouring the permission's own effect (sprint 022 RFC section 7):
 *  - allowed: the control renders as is.
 *  - lock / disable: the control stays visible but disabled, with a tooltip saying why (and the code).
 *  - upsell: visible but disabled, tooltip says the plan doesn't include it.
 *  - hide / gate / redact / meter: nothing renders (use `fallback` to show something else).
 * Children may be a render prop receiving the decision when a control needs a custom refused look.
 */
export function Can({
  perm,
  children,
  fallback = null,
}: {
  perm: PermKey
  children: ReactNode | ((a: Access) => ReactNode)
  fallback?: ReactNode
}) {
  const a = useAccess(perm)
  if (typeof children === 'function') return <>{children(a)}</>
  if (a.allowed) return <>{children}</>
  if ((a.effect === 'lock' || a.effect === 'disable' || a.effect === 'upsell') && isValidElement<{ disabled?: boolean; title?: string }>(children)) {
    const title =
      a.effect === 'upsell'
        ? 'Your plan does not include this. Upgrade to use it.'
        : `You don't have permission to do this (${a.code}). Ask the owner or a manager.`
    return cloneElement(children, { disabled: true, title })
  }
  return <>{a.effect === 'hide' ? null : fallback}</>
}

/**
 * Show a control ONLY to people who hold the permission. Unlike `Can` (which honours the permission's own
 * "lock" look and leaves a disabled button), this removes the control entirely. A refusal because of the PLAN
 * (not_entitled) keeps the upsell look, since that prompts an upgrade rather than reflecting a missing permission.
 */
export function Allow({ perm, anyOf, children }: { perm?: PermKey; anyOf?: readonly PermKey[]; children: ReactNode }) {
  const { held, features } = useContext(Ctx)
  const keys = anyOf ?? (perm ? [perm] : [])
  if (keys.some((k) => decide(held, k, features).allowed)) return <>{children}</>
  const upsell = keys.some((k) => decide(held, k, features).reason === 'not_entitled')
  if (upsell && isValidElement<{ disabled?: boolean; title?: string }>(children)) {
    return cloneElement(children, { disabled: true, title: 'Your plan does not include this. Upgrade to use it.' })
  }
  return null
}
