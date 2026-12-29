import { Children, Fragment, isValidElement, type ReactNode } from 'react'
import { Box, Button, Divider, Row, Stack, Switch, Text, useBreakpoint } from '@servd/ui'

/**
 * The page chrome shared by every settings screen. On desktop (`lg`, ≥1024px) it matches Figma's
 * `Page` node (208:56627): 96px side / 48px top / 24px bottom gutters, a 20px vertical rhythm, the
 * 44px page title and the 15px muted subtitle; the side gutter clamps down on a narrow panel (min
 * 24px) and the panel owns the max width. Below 1024px — the stacked menu + section detail pages —
 * the heavy gutters would crowd the content, so it drops to a tight 16px side / 20px top & bottom
 * frame (note-2 #14). These gutters are not spacing tokens, so this is the sanctioned use of `style`.
 */
export function SettingsPage({
  children,
  title = 'Settings',
  subtitle = 'Manage your restaurant, team, billing and security.',
  above,
}: {
  children: ReactNode
  /** Page heading. Defaults to "Settings"; a section detail below 1024px passes its own name. */
  title?: string
  /** Muted sub-heading under the title. Pass `null` to hide it (section detail screens). */
  subtitle?: ReactNode
  /** Slot above the heading — the back button on a ≤1024px section detail. */
  above?: ReactNode
}) {
  const bp = useBreakpoint()
  const isPhone = bp === 'base'
  const isDesktop = bp === 'lg'
  return (
    <Box
      style={{
        width: '100%',
        // Desktop keeps the Figma `Page` gutters; below 1024px the shell already supplies the
        // mobile/tablet gutter (owner-shell's non-full-width inset), so this inner box adds none —
        // otherwise the two stack into a double inset (note-2 #14).
        paddingInline: isDesktop ? 'clamp(24px, 6vw, 96px)' : 0,
        paddingTop: isDesktop ? 48 : 0,
        paddingBottom: isDesktop ? 24 : 0,
      }}
    >
      <Stack gap={5}>
        <Stack gap={3}>
          {above}
          <Text as="h1" size={isPhone ? '2xl' : 'display'} weight="medium">
            {title}
          </Text>
          {subtitle ? (
            <Text size="body-lg" tone="text-muted">
              {subtitle}
            </Text>
          ) : null}
        </Stack>
        {children}
      </Stack>
    </Box>
  )
}

/**
 * A settings section: a 300px label/description column beside a flexible controls column, with a
 * dashed top divider. Two-column on **desktop** (`lg`, ≥1024px); **stacked below that** — i.e. on
 * tablet AND phone (note-2 #9: settings must reflow for tablets, not only phones). Before, the split
 * only collapsed via flex-wrap once the panel got physically narrow, so a tablet-width panel kept the
 * cramped 2-column. The dashed border is an inline style — token shorthand has no dashed-border
 * utility and the no-tailwind-in-screens rule allows `style`.
 */
export function SettingsSection({
  title,
  description,
  children,
  stacked = false,
  divider = true,
}: {
  title: string
  description?: ReactNode
  children: ReactNode
  stacked?: boolean
  /** Dashed rule above the section. Off for the FIRST section of a page: the tab bar's own underline
   * already sits right above it, so a second dotted line there only reads as noise (note: co-founder, 23 Dec). */
  divider?: boolean
}) {
  // Stack below the desktop breakpoint (anything that is not `lg`), or when the caller forces it.
  const stackBelowDesktop = useBreakpoint() !== 'lg'
  const column = stacked || stackBelowDesktop
  return (
    <Box
      as="section"
      py={6}
      style={divider ? { borderTop: '1px dashed var(--color-border-subtle)' } : undefined}
    >
      <Row
        gap={column ? 4 : 6}
        align="start"
        style={{ flexWrap: 'wrap', flexDirection: column ? 'column' : undefined }}
      >
        <Stack gap={2} style={{ width: column ? '100%' : 300, flexShrink: 0, maxWidth: '100%' }}>
          <Text as="h2" size="base" weight="medium">
            {title}
          </Text>
          {description ? (
            <Text size="body-sm" tone="text-muted">
              {description}
            </Text>
          ) : null}
        </Stack>
        <Stack gap={4} style={{ flex: 1, minWidth: 0, width: column ? '100%' : undefined }}>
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
  // Below desktop (tablet + phone) the actions (e.g. Edit roles + Invite staff) would squeeze the
  // title into a sliver, so the heading gets its own row and the actions sit below it (note-2 #9:
  // tablets reflow too). Only `lg` keeps them on one baseline row.
  const stackActions = useBreakpoint() !== 'lg'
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
  if (stackActions) {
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
