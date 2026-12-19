/**
 * Placeholder data for the parts of the dashboard Figma (173:6867) the backend has no field for yet.
 * See FIGMA-PASS-2.md → "Data gaps faked". These exist only so the screen matches the design; a real
 * backend would populate them from the reports domain.
 *
 *   - Avg prep time        — no field on SummaryView (reports has no prep aggregate).
 *   - Best / lowest seller — no per-item sales ranking endpoint.
 *   - Owner greeting name  — mock mode has no authenticated AuthUser (no /auth/me session), so the
 *                            greeting has no real first name to use.
 *
 * Marked clearly and kept out of the real query hooks so nothing downstream mistakes them for live data.
 */

export const DASHBOARD_PLACEHOLDER = {
  ownerFirstName: 'Adaeze',
  avgPrep: { label: '18 mins', delta: '2 mins faster than yesterday', deltaDirection: 'up' as const },
  bestSeller: { name: 'Catfish peppersoup', sub: '₦311,939.32 · 124 orders this week' },
  lowestSeller: { name: 'Rabbit peppersoup', sub: '₦39,999.32 · 6 orders this week' },
} as const
