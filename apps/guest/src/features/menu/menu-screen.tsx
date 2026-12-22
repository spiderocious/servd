import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ROUTES, scheduleLabel } from '@servd/core'
import {
  Box,
  Button,
  CallWaiterButton,
  Center,
  FloatingCheckout,
  MenuTabs,
  WelcomeSheet,
  Stack,
  StorefrontHeader,
  Text,
  useIsMobile,
} from '@servd/ui'
import { apiClient, EP } from '@servd/api'
import { QrCode, RefreshCw, Pencil, AlertCircle } from '@icons'
import type { CallReasonView } from '../../data/types'
import { useCart, useMenu } from '../../data/use-cart'
import { useWaiterCall } from '../../data/use-waiter-call'
import { useGuestOrders } from '../../data/use-guest-orders'
import { useGuestName } from '../../data/use-guest-name'
import { QrScanner } from '../entry'
import { MealView } from './widgets/meal-view'
import { Basket } from './widgets/basket'
import { Checkout } from './widgets/checkout'
import { CallFlow, type CallPanel } from './widgets/call-flow'
import { MenuSkeleton } from './widgets/menu-skeleton'
import { MenuSections } from './widgets/menu-sections'
import { CategoryNav } from './widgets/category-nav'
import { filterMenu } from './helpers/filter-menu'
import { tableDisplayName } from './helpers/table-name'
import { AppearanceControl } from './widgets/appearance-control'
import { NameGate } from './widgets/name-gate'

type Overlay = 'none' | 'cart' | 'summary' | 'meal'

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
  const [overlay, setOverlay] = useState<Overlay>('none')
  const [search, setSearch] = useState('')
  const [callPanel, setCallPanel] = useState<CallPanel>('none')
  const [themeOpen, setThemeOpen] = useState(false)
  // The welcome card shows once per visit to a table (a refresh keeps it dismissed; a new scan shows it).
  const welcomeKey = `servd.menu.welcomed.${tableToken ?? ''}`
  const [welcomed, setWelcomed] = useState(() => window.sessionStorage.getItem(welcomeKey) === '1')

  const menu = useMenu(tableToken, { demo })
  const cart = useCart(tableToken, menu.getItem, menu.hasItem, menu.status === 'ready')
  const guestOrders = useGuestOrders(demo ? undefined : tableToken)
  const guestName = useGuestName()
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

  // Several menus can be live on one table at once (live + assigned + inside their schedule): the guest
  // switches between them with tabs; chips, sections and Popular follow the selected one.
  const [menuId, setMenuId] = useState<string | null>(null)
  const current = menu.menus.find((m) => m.menuGroup.id === menuId) ?? menu.menus[0]
  const currentCategories = current?.categories ?? []
  const currentPopular = useMemo(() => currentCategories.flatMap((c) => c.items).filter((i) => i.popular), [currentCategories])
  const currentHint = current && current.schedule !== '[]' && current.schedule !== '' ? scheduleLabel(current.schedule) : ''

  const [activeCategory, setActiveCategory] = useState('popular')
  const categories = useMemo(
    () => [
      ...(currentPopular.length > 0 ? [{ id: 'popular', label: 'Popular' }] : []),
      ...currentCategories.map((c) => ({ id: c.id, label: c.name })),
    ],
    [currentCategories, currentPopular.length],
  )

  const callActive = call.phase !== 'idle'
  const fabLabel =
    call.phase === 'finding'
      ? 'Finding a waiter…'
      : call.phase === 'onTheWay'
        ? `${call.waiterName || 'A waiter'} is on the way`
        : call.phase === 'late'
          ? 'Still on the way'
          : call.phase === 'arrived'
            ? 'Request complete'
            : 'Call waiter'
  const openCallWaiter = useCallback(() => setCallPanel(callActive ? 'status' : 'form'), [callActive])

  // A failed call reverts to idle with `error` set — keep the form open so the guest sees why.
  useEffect(() => {
    if (call.error) setCallPanel('form')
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
  const searching = search.trim().length > 0
  // Search looks across EVERY visible menu; with several, the section title carries the menu name.
  const allCategories = menu.menus.flatMap((m) =>
    m.categories.map((c) => (menu.menus.length > 1 ? { ...c, name: `${m.menuGroup.name} · ${c.name}` } : c)),
  )
  const results = searching ? filterMenu(allCategories, search) : currentCategories
  const resultCount = results.reduce((n, c) => n + c.items.length, 0)

  return (
    <Box bg="panel" style={{ minHeight: '100dvh' }}>
      {/* Sticky top: header + category chips */}
      <Box bg="panel" style={{ position: 'sticky', top: 0, zIndex: 30 }}>
        <StorefrontHeader
          name={restaurantName}
          logoUrl={menu.business?.logoUrl ?? null}
          location={menu.business?.location ?? ''}
          tableLabel={tableDisplayName(menu.table?.label)}
          search={search}
          onSearchChange={setSearch}
          cartCount={cart.count}
          cartLabel={cart.count === 0 && guestOrders.active.length > 0 ? 'Order in progress' : undefined}
          onCart={() => setOverlay('cart')}
          onCallWaiter={openCallWaiter}
          callLabel={callActive ? fabLabel : undefined}
          onThemeToggle={() => setThemeOpen((v) => !v)}
          themeOpen={themeOpen}
          themePanel={<AppearanceControl open={themeOpen && isDesktop} isDesktop onClose={() => setThemeOpen(false)} />}
        />
        {!searching && (
          <MenuTabs
            menus={menu.menus.map((m) => ({ id: m.menuGroup.id, name: m.menuGroup.name }))}
            activeId={current?.menuGroup.id ?? ''}
            onSelect={(id) => {
              setMenuId(id)
              setActiveCategory('popular')
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            hint={currentHint}
          />
        )}
        {!searching && (
          <Box border="border" style={{ borderWidth: 0, borderBottomWidth: 0.5 }}>
            <CategoryNav categories={categories} activeId={activeCategory} onSelect={selectCategory} isPhone={isMobile} />
          </Box>
        )}
      </Box>
      {!isDesktop && <AppearanceControl open={themeOpen} isDesktop={false} onClose={() => setThemeOpen(false)} />}

      {!welcomed && (
        <WelcomeSheet
          restaurantName={restaurantName}
          address={menu.business?.address || menu.business?.location || ''}
          onContinue={() => {
            window.sessionStorage.setItem(welcomeKey, '1')
            setWelcomed(true)
          }}
        />
      )}

      {/* Menu body */}
      <Box style={{ maxWidth: 1200, marginInline: 'auto', paddingInline: isMobile ? 12 : 24, paddingTop: isMobile ? 16 : 72, paddingBottom: 160 }}>
        {searching ? (
          resultCount > 0 ? (
            <Stack gap={4}>
              <Text as="h2" size="xl" font="display">
                {resultCount} {resultCount === 1 ? 'result' : 'results'} for “{search.trim()}”
              </Text>
              <MenuSections popular={[]} categories={results} isPhone={isMobile} onOpen={openMeal} />
            </Stack>
          ) : (
            <Center style={{ minHeight: 280 }}>
              <Stack gap={1} align="center">
                <Text as="h2" size="xl" font="display">
                  Nothing found
                </Text>
                <Text tone="text-muted" align="center">
                  No dishes match “{search.trim()}”. Try a different word.
                </Text>
              </Stack>
            </Center>
          )
        ) : (
          <MenuSections popular={currentPopular} categories={currentCategories} isPhone={isMobile} onOpen={openMeal} />
        )}
      </Box>

      {/* Floating: Call waiter FAB (phone only — desktop has it in the header) + the checkout pill */}
      {isMobile && !callActive && (
        <Box style={{ position: 'fixed', insetInline: 0, bottom: cart.count > 0 ? 76 : 16, zIndex: 40, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
          <Box style={{ pointerEvents: 'auto' }}>
            <CallWaiterButton onClick={openCallWaiter} label={callActive ? fabLabel : 'Call waiter'} />
          </Box>
        </Box>
      )}
      {cart.count > 0 && (
        <FloatingCheckout
          count={cart.count}
          onView={() => setOverlay('cart')}
          onEdit={() => setOverlay('cart')}
          onCheckout={() => setOverlay('summary')}
        />
      )}

      {/* Overlays */}
      {overlay === 'meal' && mealId && (
        <MealView
          key={mealId}
          item={menu.getItem(mealId)}
          categoryName={menu.menus.flatMap((m) => m.categories).find((c) => c.items.some((i) => i.id === mealId))?.name}
          onClose={close}
          onAdd={(variationId, sideIds, qty) => {
            cart.add(mealId, variationId, sideIds, qty)
            close()
          }}
        />
      )}

      {overlay === 'cart' && (
        <Basket
          tableToken={tableToken}
          demo={demo}
          cart={cart}
          getItem={menu.getItem}
          orders={guestOrders.orders}
          onClose={close}
          onCheckout={() => setOverlay('summary')}
        />
      )}

      {overlay === 'summary' && (
        <Checkout
          tableToken={tableToken}
          demo={demo}
          cart={cart}
          guestName={menu.requireGuestName ? guestName.name : ''}
          getItem={menu.getItem}
          onBack={() => setOverlay('cart')}
          onPlaced={(ref) => {
            guestOrders.add(ref)
            setOverlay('cart')
          }}
        />
      )}

      {/* The owner turned on "Ask for the guest's name before ordering": gate the menu until one is saved
          (after the welcome card, so two modals never stack). */}
      {!demo && welcomed && menu.requireGuestName && !guestName.name && (
        <NameGate restaurantName={menu.business?.name ?? ''} onSave={guestName.save} />
      )}

      <CallFlow
        panel={callPanel}
        onPanel={setCallPanel}
        call={call}
        tableName={tableDisplayName(menu.table?.label)}
        reasons={callReasons}
        onRequest={request}
        onCallAgain={callAgain}
        onCancel={cancel}
        onReset={reset}
      />
    </Box>
  )
}
