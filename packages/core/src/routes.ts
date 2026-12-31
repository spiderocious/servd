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

  // The cross-app login handoff return leg (sprint 011): the accounts app redirects the browser back
  // to `<app-origin>/auth/callback?code=…`, which exchanges the code for tokens. A top-level path (not
  // under an app base), so it's the same literal in every app and matches what the guards send as
  // redirect_uri (`${window.location.origin}/auth/callback`). Rendered OUTSIDE the app's auth guard.
  AUTH_CALLBACK: route("auth/callback"),
  /** AI-Snap phone handoff page (C-05): opened from a QR code, no login — the token is the credential. */
  SNAP_PHONE: route("snap/:token"),

  // The shared accounts app (accounts.getservd.io) — the cross-app sign-in / sign-up front door that
  // owner, kitchen and waiter redirect to when they have no session. Top-level paths (accounts owns
  // its origin root): the role-app guards hard-redirect to `${AUTH_BASE_URL}/login?target=…`, so LOGIN
  // must be the literal `/login`. VERIFY is the OTP step; SIGN_UP is new-business onboarding.
  ACCOUNTS: {
    LOGIN: route("login"),
    VERIFY: route("verify"),
    SIGN_UP: route("signup"),
    ONBOARDING: route("onboarding"), // sprint 021 F6: the resumable setup wizard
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
    CUSTOMERS: route("customers", OWNER_BASE),
    CUSTOMER_DETAIL: route("customers/:phone", OWNER_BASE),
    REPORTS: route("reports", OWNER_BASE),
    REPORTS_SALES: route("reports/sales", OWNER_BASE),
    REPORTS_ORDERS: route("reports/orders", OWNER_BASE),
    REPORTS_PAYMENTS: route("reports/payments", OWNER_BASE),
    REPORTS_WAITER_CALLS: route("reports/waiter-calls", OWNER_BASE),
    SETTINGS: route("settings", OWNER_BASE),
    /** Profile tab's own path. Below 1024px, SETTINGS shows the section menu, so Profile
     * needs a non-index home to be opened from that list (and to carry a back button). */
    SETTINGS_PROFILE: route("settings/profile", OWNER_BASE),
    SETTINGS_PREFERENCES: route("settings/preferences", OWNER_BASE),
    SETTINGS_TAXES: route("settings/taxes", OWNER_BASE),
    SETTINGS_BILLING: route("settings/billing", OWNER_BASE),
    SETTINGS_PAYOUTS: route("settings/payouts", OWNER_BASE),
    SETTINGS_STAFF: route("settings/staff", OWNER_BASE),
    SETTINGS_SECURITY: route("settings/security", OWNER_BASE),
    SETTINGS_AUDIT: route("settings/audit-log", OWNER_BASE),
    SETTINGS_ROLES: route("settings/roles", OWNER_BASE),
    SETTINGS_ROLE_NEW: route("settings/roles/new", OWNER_BASE),
    SETTINGS_ROLE: route("settings/roles/:roleId", OWNER_BASE),
    SETTINGS_ROLE_EDIT: route("settings/roles/:roleId/edit", OWNER_BASE),
    SETTINGS_STAFF_INVITE: route("settings/staff/invite", OWNER_BASE),
    SETTINGS_STAFF_ACCESS: route("settings/staff/:staffId/access", OWNER_BASE),
    SETTINGS_BILLING_PLAN: route("settings/billing/plan", OWNER_BASE),
    PAYOUTS: route("payouts", OWNER_BASE),
    PAYOUT_REQUESTS: route("payouts/requests", OWNER_BASE),
    PAYOUT_ACCOUNTS: route("payouts/accounts", OWNER_BASE),
    PAYOUT_DETAIL: route("payouts/requests/:payoutId", OWNER_BASE),
    /** Phone-only "More" overflow screen (the 5th bottom-tab): Categories, Finance, Reports, Settings, etc. */
    MORE: route("more", OWNER_BASE),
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
    ROLES: route("roles", ADMIN_BASE),
    SUPPORT: route("support", ADMIN_BASE),
    SUPPORT_TICKET: route("support/:ticketId", ADMIN_BASE),
    SETTINGS_CONFIG: route("settings/config", ADMIN_BASE),
    SETTINGS_PROVIDERS: route("settings/providers", ADMIN_BASE),
  },

  // The referral-partner app (partners.getservd.io) — a separate aud:partner principal with its own
  // origin root (like accounts/admin). Logged out: LOGIN / SIGN_UP. Logged in: the three sections
  // Referrals (the dashboard, at the origin root), Payouts, Settings. Sprint 019 F2.
  PARTNER: {
    LOGIN: route("login"),
    SIGN_UP: route("signup"),
    REFERRALS: { absPath: "/", relativePath: "/" },
    PAYOUTS: route("payouts"),
    SETTINGS: route("settings"),
  },

  CUSTOMER: {
    // Guest entry: the landing screen at "/" (code field + Scan QR). The table code is a SHORT, flat
    // top-level path — "/<code>" — so an owner's QR can encode the shortest possible URL
    // (<GUEST_BASE_URL>/<code>) and a guest can type the code by hand. The same code is used as-is for
    // GET /menu/:code, POST /orders/:code and POST /calls/:code (the backend uses one token for all
    // three — see notice.md); it's passed through to those endpoints unchanged.
    LANDING: { absPath: "/", relativePath: "/" },
    // The storefront menu for a table code. Flat and short on purpose: the guest app serves the menu at
    // the BARE "/<code>". The backend prints `<GUEST_BASE_URL>/m/<code>` on the QR; the marketing site
    // redirects "/m/<code>" to the guest host (buy.getservd.io/<code>), so the guest app itself never
    // sees a "/t/" or "/m/" segment — only "/<code>". (Go-live decision 2026-12-21: no "/t/" anywhere.)
    MENU: { absPath: "/:code", relativePath: ":code" },
    // Owner → guest preview (read-only): `/preview/<signed token>`. The token is minted by the owner app
    // (POST /owner/menu-preview-links) and covers one menu or all of a business's menus. Two segments, so
    // it never collides with the bare "/<code>" storefront route.
    PREVIEW: { absPath: "/preview/:token", relativePath: "preview/:token" },
    // A UI-only demo table backed by mock data, so the storefront can be shown without a real table.
    DEMO: { absPath: "/demo", relativePath: "demo" },
  },

  // Internal (non-guest-facing) routes live under /app/* so the top level stays free for short table
  // codes. A code can never be "mock-checkout"/"design-system" because those now sit under /app.
  MOCK_CHECKOUT: { absPath: "/app/mock-checkout", relativePath: "app/mock-checkout" },

  DESIGN_SYSTEM: { absPath: "/app/design-system", relativePath: "app/design-system" },
} as const;
