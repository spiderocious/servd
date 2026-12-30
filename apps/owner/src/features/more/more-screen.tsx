import { openContactSupport } from '../../app/contact-support'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { useAuth } from '@servd/api'
import { Badge, Box, BrandTile, Button, ListRow, Row, Stack, Text } from '@servd/ui'
import { LayoutDashboard, Wallet, BarChart2, Settings, Sun, Moon, HelpCircle } from '@icons'
import { useBusinessProfile, useBranch } from '../../app/shell/api/use-business'
import { useTheme } from '../../app/theme/theme-provider'

/** Wraps a glyph so it renders in the muted text tone (icons inherit `currentColor`). */
function MutedIcon({ children }: { children: ReactNode }) {
  return (
    <Box as="span" color="text-muted" style={{ display: 'inline-flex' }}>
      {children}
    </Box>
  )
}

/** A labelled group of rows inside a single bordered card (Figma More · Mobile groups). */
function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Stack gap={2}>
      <Text as="h2" size="xs" weight="semibold" tone="text-muted" style={{ letterSpacing: '0.6px' }}>
        {label}
      </Text>
      <Box border="border" radius="card" bg="panel" style={{ overflow: 'hidden' }}>
        {children}
      </Box>
    </Stack>
  )
}

/**
 * The owner **"More" screen** — the phone-only overflow reached from the bottom bar's 5th tab (Figma
 * `More · Mobile` 2064:8794). A business card with a Switch action, then the sections that don't fit in
 * the four primary tabs (Categories, Finance, Reports under MANAGE; Settings, Appearance, Help under
 * ACCOUNT), a Sign-out, and a signed-in-as footer. Desktop never routes here — the sidebar carries all
 * of these — but the route is harmless there and simply shows the same list.
 *
 * Subtitles are section *descriptions* (as in Figma), not live stats, so nothing is fabricated; the
 * only live values are the business identity, the current theme, and the signed-in email.
 */
export function MoreScreen() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const { data: business } = useBusinessProfile()
  const { data: branch } = useBranch(user?.homeBranchId)

  const businessName = business?.name ?? 'Your restaurant'
  const branchLine = [branch?.name ?? 'Main', 'Owner'].filter(Boolean).join(' · ')

  function signOut() {
    logout()
    navigate(ROUTES.ROOT.absPath, { replace: true })
  }

  return (
    <Stack gap={5}>
      <Text as="h1" size="2xl" weight="medium">
        More
      </Text>

      {/* Business card. */}
      <Box border="border" radius="card" bg="panel" style={{ padding: '14px 12px 14px 16px' }}>
        <Row gap={3} align="center">
          <BrandTile name={businessName} size="md" />
          <Stack style={{ minWidth: 0, flex: 1 }}>
            <Text as="span" size="base" weight="semibold" truncate>
              {businessName}
            </Text>
            <Text as="span" size="sm" tone="text-muted" truncate>
              {branchLine}
            </Text>
          </Stack>
          <Button variant="secondary" size="sm" onClick={() => navigate(ROUTES.OWNER.SETTINGS.absPath)}>
            Switch
          </Button>
        </Row>
      </Box>

      <Group label="MANAGE">
        <ListRow
          leading={<MutedIcon><LayoutDashboard size={20} /></MutedIcon>}
          title="Categories"
          subtitle="Menu groups, categories and add-ons"
          onClick={() => navigate(ROUTES.OWNER.MENU.absPath)}
        />
        <ListRow
          leading={<MutedIcon><Wallet size={20} /></MutedIcon>}
          title="Finance"
          subtitle="Sales, payouts and accounts"
          onClick={() => navigate(ROUTES.OWNER.PAYOUTS.absPath)}
        />
        <ListRow
          leading={<MutedIcon><BarChart2 size={20} /></MutedIcon>}
          title="Reports"
          subtitle="Sales, items and payments"
          status={<Badge variant="brand">New</Badge>}
          onClick={() => navigate(ROUTES.OWNER.REPORTS.absPath)}
        />
      </Group>

      <Group label="ACCOUNT">
        <ListRow
          leading={<MutedIcon><Settings size={20} /></MutedIcon>}
          title="Settings"
          subtitle="Profile, taxes, staff, billing"
          onClick={() => navigate(ROUTES.OWNER.SETTINGS.absPath)}
        />
        <ListRow
          leading={
            theme === 'dark' ? (
              <MutedIcon><Moon size={20} /></MutedIcon>
            ) : (
              <MutedIcon><Sun size={20} /></MutedIcon>
            )
          }
          title="Appearance"
          subtitle={theme === 'dark' ? 'Dark' : 'Light'}
          onClick={toggleTheme}
        />
        <ListRow
          leading={<MutedIcon><HelpCircle size={20} /></MutedIcon>}
          title="Help & support"
          onClick={() => openContactSupport()}
        />
      </Group>

      <Button variant="danger" fullWidth onClick={signOut}>
        Sign out
      </Button>

      <Text as="p" size="xs" tone="text-muted" align="center">
        {user?.email ? `Signed in as ${user.email}` : 'Signed in'}
      </Text>
    </Stack>
  )
}
