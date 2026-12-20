type RouteNode = {
  absPath: string;
  relativePath: string;
};

function route(path: string, base = ""): RouteNode {
  return {
    absPath: base ? `${base}/${path}` : `/${path}`,
    relativePath: path,
  };
}

const ONBOARDING_BASE = "/onboarding";
const OWNER_BASE = "/owner";
const KITCHEN_BASE = "/kitchen";
const WAITER_BASE = "/waiter";
const ADMIN_BASE = "/admin";

export const ROUTES = {
  ROOT: { absPath: "/", relativePath: "/" },

  ONBOARDING: {
    ROOT: route("onboarding"),
    SIGN_UP: route("sign-up", ONBOARDING_BASE),
    PLAN_SELECTION: route("plan", ONBOARDING_BASE),
    CHECKOUT: route("checkout", ONBOARDING_BASE),
    LOGIN: route("login", ONBOARDING_BASE),
    ENTER_CODE: route("enter-code", ONBOARDING_BASE),
  },

  OWNER: {
    ROOT: route("owner"),
    DASHBOARD: route("dashboard", OWNER_BASE),
    ORDERS: route("orders", OWNER_BASE),
    MENU: route("menu", OWNER_BASE),
    MENU_ADD: route("menu/add", OWNER_BASE),
    MENU_ADD_MANUAL: route("menu/add/manual", OWNER_BASE),
    MENU_AI_SNAP: route("menu/ai-snap", OWNER_BASE),
    MENU_AI_SNAP_PHOTOS: route("menu/ai-snap/photos", OWNER_BASE),
    MENU_AI_SNAP_PROCESSING: route("menu/ai-snap/processing", OWNER_BASE),
    MENU_AI_SNAP_REVIEW: route("menu/ai-snap/review", OWNER_BASE),
    MENU_GROUP: route("menu/:groupId", OWNER_BASE),
    MENU_GROUP_CATEGORIES: route("menu/:groupId/categories", OWNER_BASE),
    MENU_GROUP_ADDONS: route("menu/:groupId/add-ons", OWNER_BASE),
    TABLES: route("tables", OWNER_BASE),
    REPORTS: route("reports", OWNER_BASE),
    REPORTS_SALES: route("reports/sales", OWNER_BASE),
    REPORTS_ORDERS: route("reports/orders", OWNER_BASE),
    REPORTS_PAYMENTS: route("reports/payments", OWNER_BASE),
    REPORTS_WAITER_CALLS: route("reports/waiter-calls", OWNER_BASE),
    SETTINGS: route("settings", OWNER_BASE),
    SETTINGS_PREFERENCES: route("settings/preferences", OWNER_BASE),
    SETTINGS_TAXES: route("settings/taxes", OWNER_BASE),
    SETTINGS_BILLING: route("settings/billing", OWNER_BASE),
    SETTINGS_STAFF: route("settings/staff", OWNER_BASE),
    SETTINGS_SECURITY: route("settings/security", OWNER_BASE),
    SETTINGS_AUDIT: route("settings/audit-log", OWNER_BASE),
    SETTINGS_ROLES: route("settings/roles", OWNER_BASE),
    SETTINGS_ROLE_NEW: route("settings/roles/new", OWNER_BASE),
    SETTINGS_ROLE: route("settings/roles/:roleId", OWNER_BASE),
    SETTINGS_ROLE_EDIT: route("settings/roles/:roleId/edit", OWNER_BASE),
    SETTINGS_STAFF_INVITE: route("settings/staff/invite", OWNER_BASE),
    SETTINGS_BILLING_PLAN: route("settings/billing/plan", OWNER_BASE),
    PAYOUTS: route("payouts", OWNER_BASE),
    PAYOUT_REQUESTS: route("payouts/requests", OWNER_BASE),
    PAYOUT_ACCOUNTS: route("payouts/accounts", OWNER_BASE),
    PAYOUT_DETAIL: route("payouts/requests/:payoutId", OWNER_BASE),
  },

  KITCHEN: {
    ROOT: route("kitchen"),
    DISPLAY: route("display", KITCHEN_BASE),
    MENU: route("menu", KITCHEN_BASE),
    DASHBOARD: route("dashboard", KITCHEN_BASE),
    ORDERS: route("orders", KITCHEN_BASE),
  },

  WAITER: {
    ROOT: route("waiter"),
    ORDERS: route("orders", WAITER_BASE),
    CALLS: route("calls", WAITER_BASE),
    TABLES: route("tables", WAITER_BASE),
    TABLE_DETAIL: route("tables/:tableId", WAITER_BASE),
    ME: route("me", WAITER_BASE),
    LOGIN: route("login", WAITER_BASE),
  },

  // The platform operator console (admin.getservd.io) — a SEPARATE audience (aud:admin) from the
  // owner/staff realm, with its own OTP login and permission namespace. Login/verify render OUTSIDE
  // the admin shell (no sidebar); everything under /admin is guarded by the admin token + a per-route
  // permission (admin:config / providers / businesses / money / dashboards / users). See the admin RFC.
  ADMIN: {
    ROOT: route("admin"),
    LOGIN: route("login", ADMIN_BASE),
    VERIFY: route("verify", ADMIN_BASE),
    DASHBOARD: route("dashboard", ADMIN_BASE),
    BUSINESSES: route("businesses", ADMIN_BASE),
    BUSINESS_DETAIL: route("businesses/:id", ADMIN_BASE),
    MONEY: route("money", ADMIN_BASE),
    CODES: route("codes", ADMIN_BASE),
    CODE_DETAIL: route("codes/:code", ADMIN_BASE),
    AUDIT: route("audit", ADMIN_BASE),
    OPERATORS: route("operators", ADMIN_BASE),
    SETTINGS_CONFIG: route("settings/config", ADMIN_BASE),
    SETTINGS_PROVIDERS: route("settings/providers", ADMIN_BASE),
  },

  CUSTOMER: {
    // Guest entry: the landing screen at "/" (code field + Scan QR). The table code is a SHORT, flat
    // top-level path — "/<code>" — so an owner's QR can encode the shortest possible URL
    // (<GUEST_BASE_URL>/<code>) and a guest can type the code by hand. The same code is used as-is for
    // GET /menu/:code, POST /orders/:code and POST /calls/:code (the backend uses one token for all
    // three — see notice.md); it's passed through to those endpoints unchanged.
    LANDING: { absPath: "/", relativePath: "/" },
    // The storefront menu for a table code. Flat and short on purpose.
    MENU: { absPath: "/:code", relativePath: ":code" },
    // A UI-only demo table backed by mock data, so the storefront can be shown without a real table.
    DEMO: { absPath: "/demo", relativePath: "demo" },
  },

  // Internal (non-guest-facing) routes live under /app/* so the top level stays free for short table
  // codes. A code can never be "mock-checkout"/"design-system" because those now sit under /app.
  MOCK_CHECKOUT: { absPath: "/app/mock-checkout", relativePath: "app/mock-checkout" },

  DESIGN_SYSTEM: { absPath: "/app/design-system", relativePath: "app/design-system" },
} as const;
