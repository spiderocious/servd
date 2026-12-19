import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Box, FormField, Input, Row, ServdMark, Spacer, Stack, Text, useBreakpoint } from '@servd/ui'
import { Camera, Pencil, X } from '@icons'
import { MethodOption } from './widgets/method-option'
import { MenuPreviewPanel } from './widgets/menu-preview-panel'

/**
 * Owner · Menus · Create a menu — the full-screen "name and method" step.
 *
 * @figma-screen Owner · Menu · Add menu (name and method)
 * @figma-node   2187:14623
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=2187-14623
 * @figma-verified 2026-12-19
 * @route /owner/menu/add
 *
 * A full-bleed wizard step (rendered OUTSIDE the owner shell): Servd lockup + close, a menu-name field,
 * and two "how to add dishes" choices (Enter manually / AI Snap menu). The chosen method carries the
 * menu name forward in router state; the group itself is created on the next step. The right half is a
 * decorative gradient preview of the guest menu.
 */
export function MenuAddScreen() {
  const navigate = useNavigate()
  const breakpoint = useBreakpoint()
  const [menuName, setMenuName] = useState('Lunch menu')
  const name = menuName.trim()

  const go = (path: string) => navigate(path, { state: { menuName: name || 'Lunch menu' } })

  return (
    <Box
      style={{
        display: 'flex',
        height: '100dvh',
        minHeight: 720,
        background: 'var(--color-panel-bg)',
        paddingBlock: 24,
        paddingRight: 24,
      }}
    >
      {/* Left · the form */}
      <Box
        style={{
          minWidth: 0,
          flex: 1,
          overflowY: 'auto',
          paddingInline: 'clamp(24px, 6vw, 80px)',
          paddingTop: 40,
        }}
      >
        <Box style={{ marginInline: 'auto', width: '100%', maxWidth: 576 }}>
          <Row align="center">
            <Row gap={2} align="center">
              <ServdMark size={24} />
              <Text size="lg" weight="semibold">
                Servd
              </Text>
            </Row>
            <Spacer grow />
            <Box
              as="button"
              onClick={() => navigate(ROUTES.OWNER.MENU.absPath)}
              aria-label="Close"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 36,
                height: 36,
                borderRadius: 8,
                color: 'var(--color-text-muted)',
                cursor: 'pointer',
              }}
            >
              <X size={20} />
            </Box>
          </Row>

          <Box style={{ height: 120 }} />

          <Stack gap={3}>
            <Text as="h1" size="heading" weight="medium">
              Create a menu
            </Text>
            <Text size="body-lg" tone="text-muted">
              Give it a name, then choose how to add dishes. Everything you add goes into this menu.
            </Text>
          </Stack>

          <Box style={{ height: 40 }} />

          <FormField
            label="Menu name"
            htmlFor="menu-name"
            hint="Guests see this as a tab on your menu, for example Lunch, Dinner or Drinks."
          >
            <Input
              id="menu-name"
              value={menuName}
              onChange={(e) => setMenuName(e.target.value)}
              placeholder="Lunch menu"
              aria-label="Menu name"
            />
          </FormField>

          <Box style={{ height: 28 }} />

          <Text as="h2" size="base" weight="semibold">
            How do you want to add dishes?
          </Text>

          <Box style={{ height: 12 }} />

          <Stack gap={4}>
            <MethodOption
              icon={<Pencil size={28} />}
              title="Enter manually"
              description="Type in each dish yourself, with photos, prices, variations and add-ons."
              onClick={() => go(ROUTES.OWNER.MENU_ADD_MANUAL.absPath)}
            />
            <MethodOption
              icon={<Camera size={28} />}
              title="AI Snap menu"
              badge="Free this month"
              description="Snap or upload photos of your paper menu. We’ll pull out every dish, price, category and add-on for you to check."
              highlighted
              onClick={() => go(ROUTES.OWNER.MENU_AI_SNAP_PHOTOS.absPath)}
            />
          </Stack>

          <Box style={{ height: 40 }} />
        </Box>
      </Box>

      {/* Right · the decorative preview (desktop only — it is a fixed 640px panel) */}
      {breakpoint === 'lg' ? (
        <Box style={{ flexShrink: 0 }}>
          <MenuPreviewPanel menuName={name} />
        </Box>
      ) : null}
    </Box>
  )
}
