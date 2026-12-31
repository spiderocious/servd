import type { Access } from '@servd/core'
import { Box, Row, Spinner, Stack, Text } from '@servd/ui'
import { ChefHat, ChevronRight, Store, Utensils } from '@icons'

/** The app each access opens, as a label + glyph. Owner access → owner app; staff → kitchen/waiter. */
const APP_META: Record<Access['app'], { label: string; Icon: typeof Store }> = {
  owner: { label: 'Owner app', Icon: Store },
  kitchen: { label: 'Kitchen app', Icon: ChefHat },
  waiter: { label: 'Waiter app', Icon: Utensils },
}

/**
 * One pickable access on the selection screen (sprint 021 F3): the role + which app it opens, for a
 * business. Tapping it hands the browser off to that app. `pending` shows a spinner while the handoff
 * code is minted + the redirect fires. No Tailwind — a styled native button wrapping @servd/ui primitives.
 */
export function AccessRow({
  access,
  pending = false,
  disabled = false,
  onPick,
}: {
  access: Access
  pending?: boolean
  disabled?: boolean
  onPick: () => void
}) {
  const meta = APP_META[access.app]
  const Icon = meta.Icon
  return (
    <button
      type="button"
      onClick={onPick}
      disabled={disabled || pending}
      aria-label={`Open ${meta.label} as ${access.roleName}`}
      style={{
        width: '100%',
        textAlign: 'left',
        border: '1px solid var(--color-border)',
        borderRadius: 12,
        background: 'var(--color-panel-bg)',
        padding: '14px 16px',
        cursor: disabled || pending ? 'default' : 'pointer',
        opacity: disabled && !pending ? 0.55 : 1,
        font: 'inherit',
        color: 'inherit',
      }}
    >
      <Row gap={3} align="center">
        <Box
          style={{
            width: 40,
            height: 40,
            flex: 'none',
            borderRadius: 10,
            display: 'grid',
            placeItems: 'center',
            background: 'var(--color-brand-muted)',
            color: 'var(--color-brand)',
          }}
        >
          <Icon size={20} aria-hidden="true" />
        </Box>
        <Stack gap={1} style={{ minWidth: 0, flex: 1 }}>
          <Text as="span" size="base" weight="semibold" truncate>
            {access.roleName}
          </Text>
          <Text as="span" size="body-sm" tone="text-muted" truncate>
            {meta.label}
          </Text>
        </Stack>
        {pending ? (
          <Spinner size="sm" />
        ) : (
          <ChevronRight size={18} aria-hidden="true" style={{ flex: 'none', color: 'var(--color-text-muted)' }} />
        )}
      </Row>
    </button>
  )
}
