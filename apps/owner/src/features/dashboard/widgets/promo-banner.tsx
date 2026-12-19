import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Box, Button, Row, Stack, Text } from '@servd/ui'
import { X } from '@icons'

/**
 * The dismissible "AI Snap" promo banner on the dashboard. Ported from `PromoBanner`
 * (`owner-dashboard-screen.tsx:146`). The brand gradient is a one-off decorative fill set via inline
 * `style` (not a token; the screen-lint only bans Tailwind classNames). The decorative food photos
 * from the original are dropped — they were Unsplash URLs, not product assets.
 */
export function PromoBanner({ onDismiss }: { onDismiss: () => void }) {
  const navigate = useNavigate()
  return (
    <Box
      radius="card"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(100deg, #0d1740 0%, #1a3bad 55%, #2d5be3 100%)',
      }}
    >
      <Box px={8} py={6}>
        <Stack gap={3}>
          <Stack gap={1}>
            <Text as="p" size="lg" weight="semibold" style={{ color: '#ffffff' }}>
              Snap your paper menu. We&rsquo;ll do the rest.
            </Text>
            <Text as="p" size="sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
              AI Snap turns a photo of your menu into dishes, prices and categories in minutes.
            </Text>
          </Stack>
          <Row>
            <Button variant="secondary" size="sm" onClick={() => navigate(ROUTES.OWNER.MENU_AI_SNAP.absPath)}>
              Try AI Snap
            </Button>
          </Row>
        </Stack>
      </Box>
      <button
        type="button"
        aria-label="Dismiss banner"
        onClick={onDismiss}
        style={{
          position: 'absolute',
          top: 12,
          right: 12,
          width: 28,
          height: 28,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 999,
          background: 'rgba(255,255,255,0.14)',
          color: '#fff',
          border: 'none',
          cursor: 'pointer',
        }}
      >
        <X size={14} />
      </button>
    </Box>
  )
}
