import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Avatar, Badge, Button, Menu, Stack, Text } from '@servd/ui'
import type { MenuItem } from '@servd/ui'
import { SlidersHorizontal, Globe, ShieldUser } from '@icons'
import { useAdminAuth } from '../admin-auth'
import { ADMIN_PERM } from '../../api/types'

/**
 * The account dropdown behind the top-bar avatar for the admin console. Shows the operator's name +
 * email and their role as a badge in the header, perm-gated quick links, and a destructive "Sign out"
 * footer. Mirrors the owner app's `AccountMenu` (shared `Menu` + `Avatar`).
 */
export function AccountMenu() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { admin, can, signOut } = useAdminAuth()

  const items: MenuItem[] = []
  if (can(ADMIN_PERM.CONFIG)) {
    items.push({
      label: 'Platform config',
      icon: <SlidersHorizontal size={16} />,
      onSelect: () => navigate(ROUTES.ADMIN.SETTINGS_CONFIG.absPath),
    })
  }
  if (can(ADMIN_PERM.PROVIDERS)) {
    items.push({
      label: 'Providers',
      icon: <Globe size={16} />,
      onSelect: () => navigate(ROUTES.ADMIN.SETTINGS_PROVIDERS.absPath),
    })
  }
  if (can(ADMIN_PERM.USERS)) {
    items.push({
      label: 'Operators',
      icon: <ShieldUser size={16} />,
      onSelect: () => navigate(ROUTES.ADMIN.OPERATORS.absPath),
    })
  }

  function handleSignOut() {
    setOpen(false)
    signOut()
    navigate(ROUTES.ADMIN.LOGIN.absPath)
  }

  return (
    <Menu
      open={open}
      onClose={() => setOpen(false)}
      items={items}
      align="end"
      label="Account"
      header={
        <Stack gap={2}>
          <Stack gap={1}>
            <Text as="span" size="sm" weight="medium" truncate>
              {admin?.name || admin?.email || '—'}
            </Text>
            <Text as="span" size="xs" tone="text-muted" truncate>
              {admin?.email ?? ''}
            </Text>
          </Stack>
          {admin?.role ? (
            <span>
              <Badge variant="brand" size="sm">
                {roleLabel(admin.role)}
              </Badge>
            </span>
          ) : null}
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
        <Avatar name={admin?.name || admin?.email} size="sm" />
      </Button>
    </Menu>
  )
}

/** Human label for an admin role string (super_admin → "Super admin"). */
function roleLabel(role: string): string {
  const map: Record<string, string> = {
    super_admin: 'Super admin',
    support: 'Support',
    finance_ops: 'Finance ops',
    read_only: 'Read only',
  }
  return map[role] ?? role
}
