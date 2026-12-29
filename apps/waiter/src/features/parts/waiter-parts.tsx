import type { ReactNode } from 'react'
import { Box, Row, Stack, Text } from '@servd/ui'

/* Shared presentational pieces across the waiter screens. App-local (single-app), zero raw Tailwind —
 * composed from @servd/ui layout primitives + tokens. Ported from the old frontend's
 * `waiter/screen/parts/waiter-ui.tsx` (PageTitle / SectionLabel / TableTile / TodaySummary). */

export function PageTitle({
  title,
  subtitle,
  trailing,
}: Readonly<{ title: string; subtitle?: string; trailing?: ReactNode }>) {
  return (
    <Row gap={3} align="end" justify="between">
      <Stack gap={1}>
        <Text as="h1" size="xl" weight="semibold">
          {title}
        </Text>
        {subtitle && (
          <Text size="body-sm" tone="text-muted">
            {subtitle}
          </Text>
        )}
      </Stack>
      {trailing}
    </Row>
  )
}

export function SectionLabel({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <Text
      as="h2"
      size="xs"
      weight="semibold"
      tone="text-muted"
      style={{ textTransform: 'uppercase', letterSpacing: '0.6px' }}
    >
      {children}
    </Text>
  )
}

type TileTone = 'brand' | 'warning' | 'positive'

const TILE_BG: Record<TileTone, 'badge-bg' | 'warning-bg' | 'positive-bg'> = {
  brand: 'badge-bg',
  warning: 'warning-bg',
  positive: 'positive-bg',
}
const TILE_FG: Record<TileTone, 'text-link' | 'text-danger' | 'text'> = {
  brand: 'text-link',
  warning: 'text-danger',
  positive: 'text',
}

/** A coloured table tile: "TABLE / 9" when a `label` is given, or just the short tag ("T8") when it isn't. */
export function TableTile({
  label,
  number,
  tone,
}: Readonly<{ label?: string; number: string; tone: TileTone }>) {
  return (
    <Box
      bg={TILE_BG[tone]}
      radius="card"
      color={TILE_FG[tone]}
      style={{ width: 52, height: 52, flexShrink: 0 }}
    >
      <Stack align="center" style={{ height: '100%', justifyContent: 'center' }}>
        {label ? (
          <Text
            size="xs"
            weight="semibold"
            tone={TILE_FG[tone]}
            style={{ textTransform: 'uppercase', letterSpacing: '0.6px' }}
          >
            {label}
          </Text>
        ) : null}
        <Text size="lg" weight="semibold" tone={TILE_FG[tone]}>
          {number}
        </Text>
      </Stack>
    </Box>
  )
}

export interface SummaryStat {
  value: string
  label: string
}

/** The "Today" / "This shift" summary strip (value over caption, evenly split). */
export function TodaySummary({ stats }: Readonly<{ stats: SummaryStat[] }>) {
  return (
    <Box border="border" radius="card" bg="panel" px={4} py={4}>
      <Row gap={3} align="start">
        {stats.map((s) => (
          <Stack key={s.label} gap={1} style={{ flex: 1, minWidth: 0 }}>
            <Text size="lg" weight="semibold">
              {s.value}
            </Text>
            <Text size="xs" tone="text-muted">
              {s.label}
            </Text>
          </Stack>
        ))}
      </Row>
    </Box>
  )
}

/** A dashed empty-state panel used across the waiter lists. */
export function EmptyPanel({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <Box border="border" radius="card" px={4} py={6} style={{ borderStyle: 'dashed' }}>
      <Text size="sm" tone="text-muted" align="center">
        {children}
      </Text>
    </Box>
  )
}
