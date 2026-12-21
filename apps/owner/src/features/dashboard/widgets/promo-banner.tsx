import type { CSSProperties } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Box, Button, Flex, Stack, Text, useBreakpoint } from '@servd/ui'
import { X } from '@icons'

/**
 * The dismissible "AI Snap" promo banner on the dashboard (Figma 176:7300 "Servd / Promo banner").
 * Ported from `PromoBanner` (`owner-dashboard-screen.tsx:146`). The brand gradient is a one-off
 * decorative fill set via inline `style` (not a token; the screen-lint only bans Tailwind classNames).
 *
 * Responsive (note-2 task 1): the banner is full-width at every width (the gradient `Box` fills its
 * container), text stays left-aligned, and the two actions sit in a wrapping `Flex` so they're
 * side-by-side on wide layouts and break onto two lines as the width narrows. The decorative food
 * photos cluster on the right (Figma) — they're absolutely positioned and clipped by the banner, and
 * hidden on phone so the copy gets the full width.
 */
export function PromoBanner({ onDismiss }: { onDismiss: () => void }) {
  const navigate = useNavigate()
  const bp = useBreakpoint()
  const isPhone = bp === 'base'
  // The food cluster only has room beside the copy once the banner is wide (lg, ≥1024px). At base/md
  // the banner is too narrow for photos + text without overlap, so it's text-only there.
  const showFood = bp === 'lg'

  return (
    <Box
      radius="card"
      style={{
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        background: 'linear-gradient(100deg, #0d1740 0%, #1a3bad 55%, #2d5be3 100%)',
      }}
    >
      {/* Decorative food cluster (Figma 176:7300), right-anchored and clipped by the banner. Dropped on
          phone so the text + buttons fill the width. Not content — purely decorative, so aria-hidden. */}
      {showFood ? <PromoFood /> : null}

      {/* The copy reclaims the right side whenever there are no photos (base/md), so keep its max-width
          open there; only reserve the right half for the cluster at lg. Tighter padding on phone. */}
      <Box px={isPhone ? 5 : 8} py={6} style={{ position: 'relative', maxWidth: showFood ? 560 : '100%' }}>
        <Stack gap={3} align="start">
          <Stack gap={1} align="start">
            <Text as="p" size="lg" weight="semibold" style={{ color: '#ffffff' }}>
              Snap your paper menu. We&rsquo;ll do the rest.
            </Text>
            <Text as="p" size="sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
              AI Snap turns a photo of your menu into dishes, prices and categories in minutes.
            </Text>
          </Stack>
          {/* Buttons sit on the dark decorative gradient, so their colours are set inline rather than
              via the theme-sensitive variant tokens (which assume a light/dark page background, not a
              fixed-dark banner). Figma 176:7300: a solid white pill with #111 text + a plain white
              "Learn more" link. `ghost`/`secondary` tokens render invisibly here in light mode. */}
          <Flex wrap gap={3} align="center">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate(ROUTES.OWNER.MENU_AI_SNAP.absPath)}
              style={{ background: '#ffffff', borderColor: '#ffffff', color: '#111111' }}
            >
              Try AI Snap
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(ROUTES.OWNER.MENU_AI_SNAP.absPath)}
              style={{ background: 'transparent', color: '#ffffff' }}
            >
              Learn more
            </Button>
          </Flex>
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
          zIndex: 1,
        }}
      >
        <X size={14} />
      </button>
    </Box>
  )
}

/** One circular, white-ringed food photo, positioned relative to the right edge of the banner. */
interface FoodDotProps {
  src: string
  /** Distance of the circle's right edge from the banner's right edge, in px. */
  right: number
  /** Vertical offset from the banner top, in px. */
  top: number
  /** Diameter, in px. */
  size: number
}

function FoodDot({ src, right, top, size }: Readonly<FoodDotProps>) {
  const style: CSSProperties = {
    position: 'absolute',
    right,
    top,
    width: size,
    height: size,
    borderRadius: '50%',
    objectFit: 'cover',
    border: '3px solid rgba(255,255,255,0.12)',
  }
  return <img src={src} alt="" aria-hidden="true" style={style} />
}

/**
 * The four overlapping food photos on the banner's right (Figma 176:7300, nodes 7134–7137). Anchored
 * to the right edge (not a fixed 996px canvas) so the cluster stays put as the banner widens, and
 * clipped by the banner's `overflow: hidden`. Decorative only.
 */
function PromoFood() {
  return (
    <Box aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {/* right/top/size mirror the Figma layout (banner right edge = 996px there). */}
      <FoodDot src="/promo/food-2.jpeg" right={236} top={22} size={92} />
      <FoodDot src="/promo/food-1.jpeg" right={224} top={112} size={132} />
      <FoodDot src="/promo/food-3.jpeg" right={58} top={70} size={148} />
      <FoodDot src="/promo/food-4.jpeg" right={-36} top={104} size={120} />
    </Box>
  )
}
