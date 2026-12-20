import { Children, Fragment, isValidElement, type ReactNode } from 'react'
import { Box, Button, Divider, Row, Stack, Switch, Text, useBreakpoint } from '@servd/ui'

/**
 * The page chrome shared by every settings screen. Matches Figma's `Page` node (208:56627): it fills
 * the content panel with 96px side / 48px top / 24px bottom gutters and a 20px vertical rhythm, the
 * 44px page title and the 15px muted subtitle. The side gutter clamps down on a narrow panel (min
 * 24px); the panel itself owns the max width, so there is no centred fixed column. The 96px gutter is
 * not a spacing token, so this is the sanctioned use of `style` for layout.
 */
export function SettingsPage({ children }: { children: ReactNode }) {
  return (
    <Box
      style={{
        width: '100%',
        paddingInline: 'clamp(24px, 6vw, 96px)',
        paddingTop: 48,
        paddingBottom: 24,
      }}
    >
      <Stack gap={5}>
        <Stack gap={3}>
          <Text as="h1" size="display" weight="medium">
            Settings
          </Text>
          <Text size="body-lg" tone="text-muted">
            Manage your restaurant, team, billing and security.
          </Text>
        </Stack>
        {children}
      </Stack>
    </Box>
  )
}

/**
 * A settings section: a 300px label/description column beside a flexible controls column, with a
 * dashed top divider. Two-column on wide screens, stacked on narrow ones (handled by flex-wrap).
 * The dashed border is an inline style — token shorthand has no dashed-border utility and the
 * no-tailwind-in-screens rule allows `style`.
 */
export function SettingsSection({
  title,
  description,
  children,
  stacked = false,
}: {
  title: string
  description?: ReactNode
  children: ReactNode
  stacked?: boolean
}) {
  return (
    <Box
      as="section"
      py={6}
      style={{ borderTop: '1px dashed var(--color-border-subtle)' }}
    >
      <Row
        gap={6}
        align="start"
        style={{ flexWrap: 'wrap', flexDirection: stacked ? 'column' : undefined }}
      >
        <Stack gap={2} style={{ width: 300, flexShrink: 0, maxWidth: '100%' }}>
          <Text as="h2" size="base" weight="medium">
            {title}
          </Text>
          {description ? (
            <Text size="body-sm" tone="text-muted">
              {description}
            </Text>
          ) : null}
        </Stack>
        <Stack gap={4} style={{ flex: 1, minWidth: 0 }}>
          {children}
        </Stack>
      </Row>
    </Box>
  )
}

/** A section header without the two-column split — for full-width lists (Staff, Taxes, Audit). */
export function SettingsHeader({
  title,
  description,
  actions,
}: {
  title: string
  description?: ReactNode
  actions?: ReactNode
}) {
  const isPhone = useBreakpoint() === 'base'
  const heading = (
    <Stack gap={1} style={{ flex: 1, minWidth: 0 }}>
      <Text as="h2" size="base" weight="medium">
        {title}
      </Text>
      {description ? (
        <Text size="body-sm" tone="text-muted">
          {description}
        </Text>
      ) : null}
    </Stack>
  )
  // On phone the actions (e.g. Edit roles + Invite staff) would squeeze the title into a sliver, so
  // the heading gets its own row and the actions sit below it. md+ keep them on one baseline row.
  if (isPhone) {
    return (
      <Stack gap={3} style={{ paddingTop: 8 }}>
        {heading}
        {actions ? <Row gap={2}>{actions}</Row> : null}
      </Stack>
    )
  }
  return (
    <Row gap={3} align="center" style={{ flexWrap: 'wrap', paddingTop: 8 }}>
      {heading}
      {actions}
    </Row>
  )
}

/** Cancel / Save footer, right-aligned above a solid divider. */
export function FormActions({
  onCancel,
  onSave,
  saveLabel = 'Save changes',
  busy,
  disabled,
}: {
  onCancel: () => void
  onSave: () => void
  saveLabel?: string
  busy?: boolean
  disabled?: boolean
}) {
  return (
    <Box py={6} style={{ borderTop: '1px solid var(--color-border-subtle)' }}>
      <Row gap={2} justify="end">
        <Button variant="secondary" onClick={onCancel} disabled={busy}>
          Cancel
        </Button>
        <Button variant="primary" onClick={onSave} loading={busy} disabled={disabled}>
          {saveLabel}
        </Button>
      </Row>
    </Box>
  )
}

/** A bordered card that stacks toggle rows, hairline-divided between each row. */
export function ToggleCard({ children }: { children: ReactNode }) {
  const rows = Children.toArray(children).filter(isValidElement)
  return (
    <Box radius="card" border="border" bg="panel" style={{ overflow: 'hidden' }}>
      {rows.map((row, i) => (
        <Fragment key={i}>
          {i > 0 ? <Divider /> : null}
          {row}
        </Fragment>
      ))}
    </Box>
  )
}

/** A standalone bordered toggle tile with a leading glyph — used in the role editor (Full access /
 * Only their branches). */
export function ToggleTile({
  icon,
  title,
  description,
  checked,
  onCheckedChange,
  disabled,
}: {
  icon: ReactNode
  title: string
  description: string
  checked: boolean
  onCheckedChange: (v: boolean) => void
  disabled?: boolean
}) {
  return (
    <Box border="border" radius="card" bg="panel" px={5} py={4} style={{ opacity: disabled ? 0.6 : 1 }}>
      <Row gap={4} align="center">
        <Box
          border="border"
          radius="input"
          style={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
        >
          {icon}
        </Box>
        <Stack style={{ flex: 1, minWidth: 0 }}>
          <Text weight="semibold">{title}</Text>
          <Text size="sm" tone="text-muted">
            {description}
          </Text>
        </Stack>
        <Switch checked={checked} onCheckedChange={onCheckedChange} disabled={disabled} aria-label={title} />
      </Row>
    </Box>
  )
}

/** One row of a ToggleCard: title + description on the left, an optional control, then the Switch. */
export function ToggleRow({
  title,
  description,
  checked,
  onCheckedChange,
  extra,
  disabled,
}: {
  title: string
  description?: string
  checked: boolean
  onCheckedChange: (v: boolean) => void
  extra?: ReactNode
  disabled?: boolean
}) {
  return (
    <Box px={4} py={3}>
      <Row gap={4} align="center">
        <Stack style={{ flex: 1, minWidth: 0 }}>
          <Text>{title}</Text>
          {description ? (
            <Text size="sm" tone="text-muted">
              {description}
            </Text>
          ) : null}
        </Stack>
        {extra}
        <Switch checked={checked} onCheckedChange={onCheckedChange} disabled={disabled} aria-label={title} />
      </Row>
    </Box>
  )
}
