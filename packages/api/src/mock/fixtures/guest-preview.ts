/**
 * Mock fixtures for the owner → guest menu preview.
 *
 *   POST /owner/menu-preview-links   → { token, expiresAt, groupId? }
 *   GET  /menu-preview/:token        → PreviewView (3 menus: live now, live-but-off-schedule, draft)
 *
 * Mirrors the real backend contract (menu.preview.go). The token here is just `mock-preview[-<groupId>]`;
 * a `-<groupId>` suffix narrows the payload to that one menu, like a real single-menu link.
 */

import { registerMocks } from '../mock-registry'

const ngn = (minor: number) => ({ amount: minor, currency: 'NGN', currencyCode: 'NGN' })

const jollof = {
  id: 'itm_jollof',
  name: 'Jollof rice with chicken',
  tag: null,
  description: 'Smoky party jollof, grilled chicken, fried plantain.',
  photoUrl: null,
  prepMinutes: 20,
  popular: true,
  soldOut: false,
  basePrice: ngn(450000),
  fromPrice: null,
  variations: [],
  sides: [{ id: 'sd_plantain', label: 'Extra plantain', price: ngn(50000), soldOut: false }],
}
const suya = {
  id: 'itm_suya',
  name: 'Beef suya',
  tag: 'Spicy',
  description: 'Thinly sliced, yaji-dusted, with onions.',
  photoUrl: null,
  prepMinutes: 15,
  popular: false,
  soldOut: false,
  basePrice: null,
  fromPrice: ngn(300000),
  variations: [
    { id: 'v_s', label: 'Small', price: ngn(300000), soldOut: false },
    { id: 'v_l', label: 'Large', price: ngn(550000), soldOut: false },
  ],
  sides: [],
}
const pancakes = {
  id: 'itm_pancakes',
  name: 'Pancake stack',
  tag: null,
  description: null,
  photoUrl: null,
  prepMinutes: 12,
  popular: false,
  soldOut: false,
  basePrice: ngn(380000),
  fromPrice: null,
  variations: [],
  sides: [],
}

const MENUS = [
  {
    menuGroup: { id: 'mg_lunch_0001', name: 'Lunch menu', color: null },
    status: 'live',
    schedule: '[]',
    categories: [{ id: 'cat_mains', name: 'Mains', items: [jollof, suya] }],
  },
  {
    menuGroup: { id: 'mg_brunch_0002', name: 'Weekend brunch', color: null },
    status: 'off_schedule',
    schedule: '[{"days":[0,6],"start":"09:00","end":"14:00"}]',
    categories: [{ id: 'cat_brunch', name: 'Brunch', items: [pancakes] }],
  },
  {
    menuGroup: { id: 'mg_snap_0003', name: 'AI-Snap import', color: null },
    status: 'draft',
    schedule: '[]',
    categories: [{ id: 'cat_snap', name: 'Scanned menu', items: [{ ...jollof, id: 'itm_snap', name: 'Jollof Rice with Chicken' }] }],
  },
]

registerMocks([
  {
    method: 'POST',
    pattern: '/owner/menu-preview-links',
    handler: (ctx) => {
      const groupId = (ctx.body as { groupId?: string } | undefined)?.groupId
      return {
        token: groupId ? `mock-preview-${groupId}` : 'mock-preview',
        expiresAt: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString(),
        ...(groupId ? { groupId } : {}),
      }
    },
  },
  {
    method: 'GET',
    pattern: '/menu-preview/:token',
    handler: (ctx) => {
      const token = ctx.params.token ?? ''
      const only = token.startsWith('mock-preview-') ? token.slice('mock-preview-'.length) : null
      const menus = only ? MENUS.filter((m) => m.menuGroup.id === only) : MENUS
      return {
        preview: true,
        business: { id: 'biz_mock', name: 'Jollof Palace' },
        currency: 'NGN',
        settings: { showPrepTimes: true, showSoldOut: true, tipsEnabled: true, defaultTipPercent: 10, showPricesWithTaxIncluded: false },
        single: only !== null,
        menus,
      }
    },
  },
])
