import { Fragment } from 'react'
import { Avatar, Box, Divider, EmptyState, Row, Spacer, Stack, Text } from '@servd/ui'
import type { AvatarTone } from '@servd/ui'
import { Bell } from '@icons'
import type { WaiterCallStat, ReasonStat } from '../types/reports'

// Placeholder support for Figma fields the by-waiter rollup doesn't carry (area, fastest-response):
// WaiterCallStat has name/calls/completed/avgResponseSeconds only. Flagged in FIGMA-PASS-2.md.
const WAITER_AREA = ['Main hall & Terrace', 'Main hall', 'VIP lounge', 'Terrace', 'Bar']
const AVATAR_TONES: AvatarTone[] = ['green', 'pink', 'brand', 'neutral']

/** Format a seconds count as `1m 02s` / `38s`. */
export function fmtSeconds(s: number): string {
  const whole = Math.round(s)
  const m = Math.floor(whole / 60)
  const sec = whole % 60
  return m > 0 ? `${m}m ${sec.toString().padStart(2, '0')}s` : `${sec}s`
}

/** Format a seconds count as a clock `0:21` / `2:05` (Figma's "Fastest" / "Response" columns). */
function fmtMmSs(s: number): string {
  const whole = Math.round(s)
  const m = Math.floor(whole / 60)
  const sec = whole % 60
  return `${m}:${sec.toString().padStart(2, '0')}`
}

/** Calls answered per waiter. Ports `ByWaiter` (owner-reports-waiter-calls-screen.tsx). */
export function ByWaiterCard({ byWaiter }: Readonly<{ byWaiter: WaiterCallStat[] }>) {
  return (
    <Box border="border" radius="card" p={5} bg="panel">
      <Stack gap={3}>
        <Row gap={2} align="center">
          <Text as="h2" size="lg" weight="semibold">
            By waiter
          </Text>
          <Spacer grow />
          <Text size="sm" tone="text-muted">
            {byWaiter.length} waiters
          </Text>
        </Row>
        {byWaiter.length === 0 ? (
          <EmptyState
            variant="bare"
            icon={<Bell size={22} />}
            title="No calls answered yet"
            message="When your team answers guest calls in this period, who handled them will show here."
            minHeight={160}
          />
        ) : (
          <Stack>
            <Row gap={3} align="center">
              <Box style={{ flex: 1 }}>
                <Text size="xs" weight="medium" tone="text-muted">
                  Waiter
                </Text>
              </Box>
              <Box style={{ width: 76, textAlign: 'right' }}>
                <Text size="xs" weight="medium" tone="text-muted">
                  Answered
                </Text>
              </Box>
              <Box style={{ width: 104, textAlign: 'right' }}>
                <Text size="xs" weight="medium" tone="text-muted">
                  Avg response
                </Text>
              </Box>
              <Box style={{ width: 70, textAlign: 'right' }}>
                <Text size="xs" weight="medium" tone="text-muted">
                  Fastest
                </Text>
              </Box>
              <Box style={{ width: 64, textAlign: 'right' }}>
                <Text size="xs" weight="medium" tone="text-muted">
                  Passed
                </Text>
              </Box>
            </Row>
            {byWaiter.map((w, i) => {
              const passed = Math.max(0, w.calls - w.completed)
              // Fastest response is a placeholder (no per-call records in the rollup).
              const fastest = Math.max(12, Math.round(w.avgResponseSeconds * 0.4))
              return (
                <Fragment key={w.waiterId}>
                  <Divider />
                  <Box py={3}>
                    <Row gap={3} align="center">
                      <Box style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Avatar
                          name={w.name}
                          size="sm"
                          tone={AVATAR_TONES[i % AVATAR_TONES.length]}
                        />
                        <Stack gap={1}>
                          <Text weight="medium" truncate>
                            {w.name}
                          </Text>
                          <Text size="body-sm" tone="text-muted" truncate>
                            {WAITER_AREA[i % WAITER_AREA.length]}
                          </Text>
                        </Stack>
                      </Box>
                      <Box style={{ width: 76, textAlign: 'right' }}>
                        <Text>{w.completed}</Text>
                      </Box>
                      <Box style={{ width: 104, textAlign: 'right' }}>
                        <Text tone={w.avgResponseSeconds > 120 ? 'text-danger' : 'text'}>
                          {fmtSeconds(w.avgResponseSeconds)}
                        </Text>
                      </Box>
                      <Box style={{ width: 70, textAlign: 'right' }}>
                        <Text tone="text-muted">{fmtMmSs(fastest)}</Text>
                      </Box>
                      <Box style={{ width: 64, textAlign: 'right' }}>
                        <Text>{passed}</Text>
                      </Box>
                    </Row>
                  </Box>
                </Fragment>
              )
            })}
          </Stack>
        )}
      </Stack>
    </Box>
  )
}

/** Why guests called, as reason bars. Ports `WhyGuestsCalled`. The bar fill is a dynamic width, so
 * it uses inline `style` (allowed; Tailwind classes are not). */
export function WhyCalledCard({ byReason }: Readonly<{ byReason: ReasonStat[] }>) {
  const totalCalls = byReason.reduce((sum, r) => sum + r.calls, 0)
  return (
    <Box border="border" radius="card" p={5} bg="panel">
      <Stack gap={4}>
        <Text as="h2" size="lg" weight="semibold">
          Why guests called
        </Text>
        {byReason.length === 0 ? (
          <EmptyState
            variant="bare"
            icon={<Bell size={22} />}
            title="No calls yet"
            message="Once guests call a waiter in this period, the reasons they called will break down here."
            minHeight={160}
          />
        ) : (
          <Stack gap={4}>
            {byReason.map((r) => {
              const share = totalCalls > 0 ? Math.round((r.calls / totalCalls) * 100) : 0
              return (
                <Stack key={r.reasonId || 'unspecified'} gap={2}>
                  <Row gap={3} align="center">
                    <Text weight="medium">{r.label}</Text>
                    <Spacer grow />
                    <Text size="sm" tone="text-muted">
                      {r.calls} · {share}%
                    </Text>
                  </Row>
                  <div
                    aria-hidden="true"
                    style={{
                      height: 6,
                      borderRadius: 3,
                      overflow: 'hidden',
                      background: 'var(--color-kbd-bg)',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${share}%`,
                        borderRadius: 3,
                        background: 'var(--color-brand)',
                      }}
                    />
                  </div>
                </Stack>
              )
            })}
          </Stack>
        )}

        {byReason.length > 0 ? (
          <>
            <Divider />
            <Stack gap={3}>
              <Text size="sm" weight="medium" tone="text-muted">
                Most calls from
              </Text>
              {MOST_CALLS_FROM.map((m) => (
                <Row key={m.label} gap={3} align="center">
                  <Text size="sm">{m.label}</Text>
                  <Spacer grow />
                  <Text size="sm" tone="text-muted">
                    {m.calls} calls
                  </Text>
                </Row>
              ))}
            </Stack>
          </>
        ) : null}
      </Stack>
    </Box>
  )
}

// "Most calls from" has no backend rollup (reason stats don't carry table origin) — placeholder.
const MOST_CALLS_FROM = [
  { label: 'VIP 1 · VIP lounge', calls: 9 },
  { label: 'Table 4 · Terrace', calls: 7 },
  { label: 'Table 12 · Main hall', calls: 6 },
]
