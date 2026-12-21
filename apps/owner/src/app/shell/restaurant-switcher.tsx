import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { useAuth } from '@servd/api'
import { Box, Menu, Stack, Text } from '@servd/ui'
import type { MenuItem } from '@servd/ui'
import { ChevronsUpDown, Settings } from '@icons'
import { useBranch, useBusinessProfile } from './api/use-business'

/** First character of the business name, for the brand logo square. */
function initialOf(name: string): string {
  return (name.trim()[0] ?? 'S').toUpperCase()
}

/**
 * The restaurant/business switcher at the top of the owner sidebar. Uses the shared `Menu` with its
 * `header` slot (business identity) + items (view details / manage staff). Ported from the old
 * `owner-shell.tsx` hand-rolled dropdown (PORT-FIX: → `Menu`). Single-business today; the "current"
 * business shows a selected radio row, seamed for multi-business later.
 */
export function RestaurantSwitcher({ collapsed = false }: { collapsed?: boolean }) {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { user } = useAuth()
  const { data: business } = useBusinessProfile()
  const { data: branch } = useBranch(user?.homeBranchId)

  const displayName = business?.name ?? 'Your restaurant'
  const logoUrl = business?.logoUrl ?? null
  const branchLine = branch ? [branch.name, branch.state].filter(Boolean).join(' · ') : 'Main branch'

  const items: MenuItem[] = [
    {
      label: displayName,
      selected: true,
      onSelect: () => {},
    },
    {
      label: 'View business details',
      icon: <Settings size={16} />,
      onSelect: () => navigate(ROUTES.OWNER.SETTINGS.absPath),
    },
    {
      label: 'Manage staff',
      icon: <Settings size={16} />,
      onSelect: () => navigate(ROUTES.OWNER.SETTINGS_STAFF.absPath),
    },
  ]

  return (
    <Menu
      open={open}
      onClose={() => setOpen(false)}
      items={items}
      label="Business"
      header={
        <Stack gap={1}>
          <Text as="span" size="sm" weight="semibold" tone="text">{displayName}</Text>
          <Text as="span" size="xs" tone="text-muted">{branchLine}</Text>
        </Stack>
      }
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={collapsed ? displayName : undefined}
        title={collapsed ? displayName : undefined}
        className={
          collapsed
            ? 'flex w-full items-center justify-center rounded-[10px] p-[6px] transition-colors hover:bg-nav-item-active'
            : 'flex w-full items-center gap-[10px] rounded-[10px] p-[6px] text-left transition-colors hover:bg-nav-item-active'
        }
      >
        {/* Brand logo square — 28px (Figma I208:56623;168:6845). Shows the uploaded logo when set,
            otherwise brand fill + white initial. Reads the shared business cache, so a logo saved in
            settings updates here (sidebar + mobile top bar) immediately — no refresh. */}
        {logoUrl ? (
          <img
            src={logoUrl}
            alt=""
            aria-hidden="true"
            className="size-[28px] shrink-0 rounded-[8px] object-cover"
          />
        ) : (
          <Box
            bg="brand"
            color="text-on-dark"
            className="flex size-[28px] shrink-0 items-center justify-center rounded-[8px]"
          >
            <Text as="span" size="sm" weight="semibold" tone="text-on-dark">
              {initialOf(displayName)}
            </Text>
          </Box>
        )}
        {/* Collapsed (tablet rail): just the brand square — hide the name + chevron. */}
        {!collapsed && (
          <>
            <Text as="span" size="sm" weight="semibold" truncate className="min-w-0 flex-1">
              {displayName}
            </Text>
            <ChevronsUpDown size={18} className="shrink-0 text-text-muted" />
          </>
        )}
      </button>
    </Menu>
  )
}
