import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Button, Row, Stack, Text, useBreakpoint } from '@servd/ui'
import { ArrowLeft } from '@icons'

/** Shared header for the role detail / editor screens: a back link to Roles, a title + subtitle,
 * an optional badge beside the title, and trailing actions. */
export function RolePageHeader({
  title,
  subtitle,
  badge,
  actions,
}: {
  title: string
  subtitle: string
  badge?: ReactNode
  actions?: ReactNode
}) {
  const navigate = useNavigate()
  const isPhone = useBreakpoint() === 'base'
  const heading = (
    <Stack gap={1} style={{ flex: 1, minWidth: 0 }}>
      <Row gap={2} align="center" style={{ flexWrap: 'wrap' }}>
        <Text as="h1" size="2xl" weight="semibold">
          {title}
        </Text>
        {badge}
      </Row>
      <Text size="sm" tone="text-muted">
        {subtitle}
      </Text>
    </Stack>
  )
  return (
    <Stack gap={4}>
      <Row>
        <Button
          variant="ghost"
          leftIcon={<ArrowLeft size={16} />}
          onClick={() => navigate(ROUTES.OWNER.SETTINGS_ROLES.absPath)}
        >
          Roles &amp; permissions
        </Button>
      </Row>
      {/* On phone the Cancel/Create actions would crush the title, so they drop to their own row. */}
      {isPhone ? (
        <Stack gap={3}>
          {heading}
          {actions ? <Row gap={2}>{actions}</Row> : null}
        </Stack>
      ) : (
        <Row gap={3} align="center" style={{ flexWrap: 'wrap' }}>
          {heading}
          {actions}
        </Row>
      )}
    </Stack>
  )
}
