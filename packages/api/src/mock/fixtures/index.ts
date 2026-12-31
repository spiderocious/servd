/**
 * Mock fixtures barrel. Each fixture module registers its endpoint(s) with the mock registry via
 * `registerMock`/`registerMocks`. This barrel imports them for their side effects so one call to
 * `installMocks()` wires them all.
 *
 * Fixtures are generated per-endpoint (see the mock-data task) from the backend API.md + the
 * `@servd/core` types + the Figma annotations, so mock data matches what screens actually render.
 * Add a new fixture file here as each screen's endpoints get mocked.
 */

// Fixture modules self-register on import. Added as screens are ported.
import './owner-menu-groups'
import './owner-aisnap'
import './owner-reports'
import './owner-business-and-team'
import './owner-tables'
import './owner-customers'
import './partner'
import './staff-orders'
import './kitchen-menu'
import './waiter-floor'
import './guest-menu'
import './finance-and-payouts'
import './owner-settings'
import './owner-account'
import './owner-exports'
import './guest-preview'
import './support'

export {}
