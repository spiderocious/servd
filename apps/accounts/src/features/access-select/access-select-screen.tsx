import { useMemo, useState } from 'react'
import type { Access, AccessesView } from '@servd/core'
import { ApiError } from '@servd/core'
import type { HandoffApp } from '@servd/api'
import { Box, Stack, Text } from '@servd/ui'
import { AuthCard } from '../widgets/auth-card'
import { callbackUrlFor } from '../login/lib/handoff-target'
import { usePickAccess } from './api/use-accesses'
import { AccessRow } from './parts/access-row'

/**
 * Access-selection screen (sprint 021 F3) — the "choose where to go" step of direct-mode login.
 *
 * Reached after a target-less (direct) login verifies the OTP: instead of dead-ending, we show every
 * access the identity holds — each a pickable (business × role/app) entry. Picking one calls
 * `/auth/authorize {identityToken, businessId, target}` to mint the one-time handoff code (no second
 * OTP), then hard-redirects the browser into that app's `/auth/callback` — the exact same handoff the
 * app→accounts→back path uses. Composition only, zero Tailwind; light mode.
 *
 * Grouping: by business, so an identity that is (say) Owner + Waiter at one restaurant and Waiter at
 * another reads cleanly. A single-access identity skips this screen entirely (handled upstream in the
 * login screen); a zero-access identity sees the onboarding nudge (F6 wires the real wizard).
 *
 * @figma-key accounts.choose-business
 * @figma-frame 6129:7700 choose-business/desktop/light
 */
export function AccessSelectScreen({ data }: { data: AccessesView }) {
  const pick = usePickAccess()
  const [pickingKey, setPickingKey] = useState<string | null>(null)

  // Group accesses by business, preserving the server's order (business name, then role).
  const groups = useMemo(() => {
    const byBiz = new Map<string, { name: string; items: Access[] }>()
    for (const a of data.accesses) {
      const g = byBiz.get(a.businessId) ?? { name: a.businessName, items: [] }
      g.items.push(a)
      byBiz.set(a.businessId, g)
    }
    return [...byBiz.entries()].map(([businessId, g]) => ({ businessId, ...g }))
  }, [data.accesses])

  function keyOf(a: Access): string {
    return `${a.businessId}:${a.roleId ?? a.app}:${a.app}`
  }

  function onPick(a: Access) {
    const key = keyOf(a)
    setPickingKey(key)
    pick.mutate(
      {
        identityToken: data.identityToken,
        businessId: a.businessId,
        target: a.app as HandoffApp,
        redirectUri: callbackUrlFor(a.app as HandoffApp),
      },
      {
        onSuccess: (result) => {
          // The backend echoes the validated redirectUri; append the one-time code and hard-redirect
          // into the target app, exactly like the app→accounts→back leg.
          const url = new URL(result.redirectUri || callbackUrlFor(a.app as HandoffApp))
          url.searchParams.set('code', result.code)
          window.location.assign(url.toString())
        },
        onError: () => setPickingKey(null),
      },
    )
  }

  if (data.accesses.length === 0) {
    // Zero-access identity (a signed-up owner who hasn't created a restaurant yet, or an invite not yet
    // provisioned). F6 routes this into the onboarding wizard; until then, a clear next step.
    return (
      <AuthCard
        title={`Welcome, ${firstName(data.displayName)}`}
        subtitle="You don’t have any restaurants yet."
      >
        <Text tone="text-muted" size="body-sm">
          Create your first restaurant to get started. If you were invited to a team, ask the owner to
          resend your invite.
        </Text>
      </AuthCard>
    )
  }

  const error = pick.error instanceof ApiError ? pick.error.message : pick.error ? 'Couldn’t continue. Try again.' : undefined

  return (
    <AuthCard
      title="Choose where to go"
      subtitle={<>Signed in as <strong>{data.email}</strong>. Pick a restaurant and role to continue.</>}
    >
      <Stack gap={5}>
        {groups.map((g) => (
          <Stack key={g.businessId} gap={2}>
            <Text as="h2" size="body-sm" weight="semibold" tone="text-muted" style={{ textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              {g.name}
            </Text>
            <Stack gap={2}>
              {g.items.map((a) => (
                <AccessRow
                  key={keyOf(a)}
                  access={a}
                  pending={pickingKey === keyOf(a)}
                  disabled={pick.isPending && pickingKey !== keyOf(a)}
                  onPick={() => onPick(a)}
                />
              ))}
            </Stack>
          </Stack>
        ))}
        {error ? (
          <Text tone="text-danger" size="body-sm" role="alert">
            {error}
          </Text>
        ) : (
          <Box />
        )}
      </Stack>
    </AuthCard>
  )
}

function firstName(name: string): string {
  return (name.trim().split(/\s+/)[0] || 'there')
}
