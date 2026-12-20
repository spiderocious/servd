import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import {
  Box,
  Button,
  CallWaiterButton,
  CartBar,
  CategoryPill,
  Center,
  Grid,
  ItemCardGrid,
  ItemCardPopular,
  Modal,
  Row,
  Stack,
  Text,
  WaiterCallModal,
  useIsMobile,
} from '@servd/ui'
import type { WaiterCallStep } from '@servd/ui'
import { apiClient, EP } from '@servd/api'
import { Sun, Moon, QrCode, RefreshCw, Pencil, AlertCircle } from '@icons'
import type { CallReasonView } from '../../data/types'
import { displayPrice, formatNaira, useCart, useMenu } from '../../data/use-cart'
import { useWaiterCall } from '../../data/use-waiter-call'
import { useTheme } from '../../app/theme/theme-provider'
import { QrScanner } from '../entry'
import { MealView } from './widgets/meal-view'
import { CartPanel } from './widgets/cart-panel'
import { CallForm } from './widgets/call-form'
import { MenuSkeleton } from './widgets/menu-skeleton'

type Overlay = 'none' | 'appearance' | 'callForm' | 'status' | 'cart' | 'meal'

/** Map the guest call phase → the frozen WaiterCallModal's callState + steps. */
function callStateFor(phase: string): 'finding' | 'on_the_way' | 'arrived' {
  if (phase === 'arrived') return 'arrived'
  if (phase === 'onTheWay' || phase === 'late') return 'on_the_way'
  return 'finding'
}
function stepsFor(phase: string): WaiterCallStep[] {
  const findingDone = phase !== 'finding'
  const onWayState = phase === 'arrived' ? 'done' : phase === 'onTheWay' || phase === 'late' ? 'active' : 'pending'
  const arrivedState = phase === 'arrived' ? 'active' : 'pending'
  return [
    { label: 'Finding a waiter', state: findingDone ? 'done' : 'active' },
    { label: phase === 'late' ? 'Still on the way' : 'On the way', state: onWayState },
    { label: 'At your table', state: arrivedState },
  ]
}

/**
 * @figma-screen Guest · Menu / Browse (storefront)
 * @figma-node   2036:722 (mobile) / 2036:3458 (web)
 * @route /customer/menu/:tableToken
 *
 * The guest storefront: browse the menu (popular + category sections), open an item to pick
 * variations/sides and add to the basket, send the order and pay, and call a waiter. Mobile-first
 * (single-column grid + bottom FAB/cart); a wider multi-column grid on desktop. Ported from the old
 * `customer/screen/menu-screen.tsx` — same endpoints (GET menu, POST order/pay/call, GET track),
 * same localStorage cart, same poll-based call + order tracking (no guest SSE).
 */
export function MenuScreen({ demo = false }: { demo?: boolean } = {}) {
  const { code } = useParams<{ code: string }>()
  const navigate = useNavigate()
  const [rescanning, setRescanning] = useState(false)
  // The table code IS the backend token (one value drives GET /menu/:code, POST /orders/:code, etc.).
  // On the demo route there's no code — a fixed demo token keeps the cart's per-table localStorage key stable.
  const tableToken = demo ? 'demo' : code
  const isMobile = useIsMobile()
  const isDesktop = !isMobile
  const { theme, setTheme, toggleTheme } = useTheme()
  const [overlay, setOverlay] = useState<Overlay>('none')

  const menu = useMenu(tableToken, { demo })
  const cart = useCart(tableToken, menu.getItem, menu.hasItem)
  const { call, request, callAgain, cancel, reset } = useWaiterCall(demo ? undefined : tableToken)

  const [callReasons, setCallReasons] = useState<CallReasonView[]>([])
  useEffect(() => {
    apiClient
      .get<CallReasonView[]>(EP.REF_CALL_REASONS, { skipAuth: true })
      .then(setCallReasons)
      .catch(() => setCallReasons([]))
  }, [])

  const [mealId, setMealId] = useState<string | null>(null)
  const openMeal = useCallback((id: string) => {
    setMealId(id)
    setOverlay('meal')
  }, [])
  const close = useCallback(() => setOverlay('none'), [])

  const [activeCategory, setActiveCategory] = useState('popular')
  const categories = useMemo(
    () => [{ id: 'popular', label: 'Popular' }, ...menu.categories.map((c) => ({ id: c.id, label: c.name }))],
    [menu.categories],
  )

  const callActive = call.phase !== 'idle'
  const reason = useMemo(() => callReasons.find((r) => r.id === call.reasonId), [callReasons, call.reasonId])
  const openCallWaiter = useCallback(() => setOverlay(callActive ? 'status' : 'callForm'), [callActive])

  // A failed call reverts to idle with `error` set — keep the form open so the guest sees why.
  useEffect(() => {
    if (call.error) setOverlay('callForm')
  }, [call.error])

  const selectCategory = useCallback((id: string) => {
    setActiveCategory(id)
    document.getElementById(`menu-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  if (rescanning) {
    return (
      <QrScanner
        onScan={(c) => navigate(ROUTES.CUSTOMER.MENU.absPath.replace(':code', encodeURIComponent(c)))}
        onClose={() => setRescanning(false)}
      />
    )
  }

  if (menu.status === 'loading') {
    return <MenuSkeleton />
  }
  if (menu.status === 'error') {
    const notFound = menu.errorKind === 'not-found'
    const noMenu = menu.errorKind === 'no-menu'
    const title = notFound ? 'Table not found' : noMenu ? 'Menu not ready yet' : "Couldn't load the menu"
    return (
      <Box bg="page" style={{ minHeight: '100dvh' }}>
        <Center style={{ minHeight: '100dvh', padding: 24 }}>
          <Stack gap={5} align="center" style={{ width: '100%', maxWidth: 360 }}>
            <Box
              bg="panel"
              color="text-muted"
              style={{ width: 56, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 14 }}
            >
              <AlertCircle size={24} aria-hidden="true" />
            </Box>
            <Stack gap={1} align="center">
              <Text as="h2" size="lg" weight="semibold" align="center">
                {title}
              </Text>
              <Text tone="text-muted" align="center">
                {menu.errorMessage ?? 'Please try again.'}
              </Text>
            </Stack>
            <Stack gap={2} align="center" style={{ width: '100%' }}>
              {notFound ? (
                <>
                  <Button variant="primary" leftIcon={<QrCode size={18} />} onClick={() => setRescanning(true)} fullWidth>
                    Scan QR code again
                  </Button>
                  <Button
                    variant="secondary"
                    leftIcon={<Pencil size={16} />}
                    onClick={() => navigate(ROUTES.CUSTOMER.LANDING.absPath)}
                    fullWidth
                  >
                    Enter a different code
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="primary" leftIcon={<RefreshCw size={16} />} onClick={menu.reload} fullWidth>
                    Try again
                  </Button>
                  <Button
                    variant="secondary"
                    leftIcon={<QrCode size={18} />}
                    onClick={() => navigate(ROUTES.CUSTOMER.LANDING.absPath)}
                    fullWidth
                  >
                    Scan or enter a code
                  </Button>
                </>
              )}
            </Stack>
          </Stack>
        </Center>
      </Box>
    )
  }

  const restaurantName = menu.business?.name ?? 'Menu'

  return (
    <Box bg="panel" style={{ minHeight: '100dvh' }}>
      {/* Header */}
      <Box bg="panel" px={4} py={3} border="border" style={{ position: 'sticky', top: 0, zIndex: 30, borderWidth: 0, borderBottomWidth: 1 }}>
        <Row gap={3} align="center" justify="between">
          <Text size="xl" weight="semibold" truncate>
            {restaurantName}
          </Text>
          <Row gap={2} align="center">
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setOverlay('appearance')} aria-label="Appearance">
              <Sun size={18} />
            </Button>
          </Row>
        </Row>
        <Box style={{ overflowX: 'auto', marginTop: 12 }}>
          <Row gap={2}>
            {categories.map((c) => (
              <CategoryPill key={c.id} label={c.label} active={c.id === activeCategory} onClick={() => selectCategory(c.id)} />
            ))}
          </Row>
        </Box>
      </Box>

      {/* Menu body */}
      <Box px={4} py={4} style={{ maxWidth: 1200, marginInline: 'auto', paddingBottom: 140 }}>
        <Stack gap={8}>
          {menu.popular.length > 0 && (
            <Box id="menu-popular" style={{ scrollMarginTop: 120 }}>
              <Stack gap={3}>
                <Text size="lg" weight="semibold">
                  Popular
                </Text>
                <Grid cols={{ base: 2, md: 3 }} gap={4}>
                  {menu.popular.map((it) => (
                    <ItemCardPopular
                      key={it.id}
                      name={it.name}
                      price={formatNaira(displayPrice(it))}
                      prepTime={it.prepMinutes ? `${it.prepMinutes} min` : ''}
                      imageUrl={it.photoUrl ?? undefined}
                      onClick={() => openMeal(it.id)}
                    />
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {menu.categories.map((category) => (
            <Box key={category.id} id={`menu-${category.id}`} style={{ scrollMarginTop: 120 }}>
              <Stack gap={3}>
                <Text size="lg" weight="semibold">
                  {category.name}
                </Text>
                <Grid cols={{ base: 2, md: 3, lg: 4 }} gap={4}>
                  {category.items.map((it) => (
                    <ItemCardGrid
                      key={it.id}
                      name={it.name}
                      price={formatNaira(displayPrice(it))}
                      variationCount={(it.variations ?? []).filter((v) => v.price).length}
                      imageUrl={it.photoUrl ?? undefined}
                      onClick={() => openMeal(it.id)}
                    />
                  ))}
                </Grid>
              </Stack>
            </Box>
          ))}
        </Stack>
      </Box>

      {/* Bottom-fixed FAB + cart bar */}
      <Box style={{ position: 'fixed', insetInline: 0, bottom: 0, zIndex: 40, padding: 16, pointerEvents: 'none' }}>
        <Stack gap={3} align="center">
          <Box style={{ pointerEvents: 'auto' }}>
            <CallWaiterButton onClick={openCallWaiter} />
          </Box>
          {cart.count > 0 && (
            <Box style={{ pointerEvents: 'auto', width: '100%', maxWidth: 420 }}>
              <CartBar orderCount={cart.count} onView={() => setOverlay('cart')} onEdit={() => setOverlay('cart')} onCheckout={() => setOverlay('cart')} />
            </Box>
          )}
        </Stack>
      </Box>

      {/* Overlays */}
      {overlay === 'meal' && mealId && (
        <MealView
          key={mealId}
          item={menu.getItem(mealId)}
          isDesktop={isDesktop}
          onClose={close}
          onAdd={(variationId, sideIds, qty) => {
            cart.add(mealId, variationId, sideIds, qty)
            close()
          }}
        />
      )}

      {overlay === 'cart' && tableToken && (
        <CartPanel tableToken={tableToken} cart={cart} getItem={menu.getItem} isDesktop={isDesktop} onClose={close} />
      )}

      {overlay === 'callForm' && (
        <CallForm
          reasons={callReasons}
          error={call.error}
          isDesktop={isDesktop}
          onClose={close}
          onSubmit={(reasonId, note) => {
            request(reasonId, note)
            setOverlay('status')
          }}
        />
      )}

      {overlay === 'status' && callActive && (
        <WaiterCallModal
          callState={callStateFor(call.phase)}
          reason={reason?.label ?? 'A waiter'}
          tableLabel="Your table"
          etaSeconds={Math.max(0, call.estimateSeconds - call.elapsedSeconds)}
          etaTotalSeconds={call.estimateSeconds}
          steps={stepsFor(call.phase)}
          onCancel={() => {
            if (call.phase === 'late') callAgain()
            else {
              cancel()
              close()
            }
          }}
          onClose={() => {
            reset()
            close()
          }}
        />
      )}

      <Modal open={overlay === 'appearance'} onClose={close} title="Appearance">
        <Stack gap={2}>
          <Button variant={theme === 'light' ? 'primary' : 'secondary'} size="md" fullWidth onClick={() => setTheme('light')}>
            Light
          </Button>
          <Button variant={theme === 'dark' ? 'primary' : 'secondary'} size="md" fullWidth onClick={() => setTheme('dark')}>
            Dark
          </Button>
        </Stack>
      </Modal>
    </Box>
  )
}
