import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { useAuth } from '@servd/api'
import { Avatar, Button, Menu, Stack, Text } from '@servd/ui'
import type { MenuItem } from '@servd/ui'
import { Settings, HelpCircle, FileText } from '@icons'
import { openContactSupport } from '../contact-support'
import { useSupportUnread } from '../support/use-support'

/**
 * The account dropdown behind the top-bar avatar. Uses the shared `Menu` with a `header` (avatar +
 * name/email) and a destructive `footer` ("Log out"). Ported from the old `owner-shell.tsx`
 * hand-rolled dropdown (PORT-FIX: → `Menu`).
 */
export function AccountMenu() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const supportUnread = useSupportUnread()

  const items: MenuItem[] = [
    {
      label: 'Settings',
      icon: <Settings size={16} />,
      onSelect: () => navigate(ROUTES.OWNER.SETTINGS.absPath),
    },
    {
      label: supportUnread > 0 ? `Support (${supportUnread})` : 'Support',
      icon: <HelpCircle size={16} />,
      onSelect: () => openContactSupport(),
    },
    { label: 'Terms and Conditions', icon: <FileText size={16} />, onSelect: () => {} },
    { label: 'Privacy Policy', icon: <FileText size={16} />, onSelect: () => {} },
  ]

  function handleLogout() {
    setOpen(false)
    logout()
    // Navigate to the app root, not the dead SPA-era `/onboarding/login`. With the session cleared,
    // `RequireAuth` turns the root into the cross-app redirect to the accounts sign-in front door —
    // one clean hop, no stale-route flash.
    navigate(ROUTES.ROOT.absPath, { replace: true })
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
          <Text as="span" size="sm" weight="medium" truncate>{user?.name ?? '—'}</Text>
          <Text as="span" size="xs" tone="text-muted" truncate>{user?.email ?? ''}</Text>
        </Stack>
      }
      footer={
        <Button variant="ghost" fullWidth role="menuitem" onClick={handleLogout}>
          Log out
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
        <Avatar name={user?.name} size="sm" />
      </Button>
    </Menu>
  )
}
