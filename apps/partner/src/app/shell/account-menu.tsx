import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Avatar, Button, Menu, Stack, Text } from '@servd/ui'
import type { MenuItem } from '@servd/ui'
import { Settings, Wallet } from '@icons'
import { usePartnerAuth } from '../partner-auth'

/**
 * The account dropdown behind the top-bar avatar for the partner app. Shows the partner's name +
 * email, quick links to Settings / Payouts, and a destructive "Sign out" footer. Mirrors the admin
 * app's `AccountMenu` (shared `Menu` + `Avatar`).
 */
export function AccountMenu() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { partner, signOut } = usePartnerAuth()

  const items: MenuItem[] = [
    {
      label: 'Payouts',
      icon: <Wallet size={16} />,
      onSelect: () => navigate(ROUTES.PARTNER.PAYOUTS.absPath),
    },
    {
      label: 'Settings',
      icon: <Settings size={16} />,
      onSelect: () => navigate(ROUTES.PARTNER.SETTINGS.absPath),
    },
  ]

  function handleSignOut() {
    setOpen(false)
    signOut()
    navigate(ROUTES.PARTNER.LOGIN.absPath)
  }

  return (
    <Menu
      open={open}
      onClose={() => setOpen(false)}
      items={items}
      align="end"
      label="Account"
      header={
        <Stack gap={1}>
          <Text as="span" size="sm" weight="medium" truncate>
            {partner?.name || partner?.email || '—'}
          </Text>
          <Text as="span" size="xs" tone="text-muted" truncate>
            {partner?.email ?? ''}
          </Text>
        </Stack>
      }
      footer={
        <Button variant="ghost" fullWidth role="menuitem" onClick={handleSignOut}>
          Sign out
        </Button>
      }
    >
      <Button
        variant="ghost"
        iconOnly
        aria-label="Account"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <Avatar name={partner?.name || partner?.email || 'Partner'} size="sm" tone="pink" />
      </Button>
    </Menu>
  )
}
