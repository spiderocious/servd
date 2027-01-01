// @figma-part "Dropdown · Date range" (owner.dashboard)
import { Allow } from '@servd/cosmos'
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { formatMoneyWhole, formatMoney, ROUTES } from "@servd/core";
import {
  Box,
  Button,
  Chart,
  DateRangePicker,
  EmptyState,
  Grid,
  QueryState,
  Row,
  Skeleton,
  Spacer,
  StatCard,
  Stack,
  Text,
  useBreakpoint,
} from "@servd/ui";
import type { DateRangeOption } from "@servd/ui";
import { Download, Camera, QrCode, Users, Utensils, BarChart2 } from "@icons";
import { useAuth } from "@servd/api";
import { useBusinessProfile } from "../../app/shell/api/use-business";
import {
  useSales,
  useSalesItems,
  usePrepTime,
  useSummary,
  useSummaryCompare,
  useOnboarding,
  useDismissOnboarding,
} from "./api/use-dashboard";
import type { ItemSales, ReportRange, SummaryDelta } from "./types/dashboard";
import { SetupChecklist } from "./widgets/setup-checklist";
import { SetupComplete } from "./widgets/setup-complete";
import { setupCardState } from "./helpers/setup-card-state";
import type { SetupStep } from "./widgets/setup-checklist";
import { SellerCard } from "./widgets/seller-card";
import { PromoBanner } from "./widgets/promo-banner";
import { DashboardSkeleton } from "./widgets/dashboard-skeleton";

const RANGES: DateRangeOption[] = [
  { value: "today", label: "Today" },
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "mtd", label: "This month" },
];

/** The presentation (everything but `done`) for each onboarding step id. The backend (GET
 * /owner/onboarding) owns which steps exist and their done-ness; the FE maps each `id` to its label,
 * description, icon, CTA and route here. */
type StepMeta = Omit<SetupStep, "id" | "done">;

const STEP_META: Record<string, StepMeta> = {
  logo: {
    label: "Add your restaurant's logo",
    description: "Guests see it on the menu and QR codes.",
    ctaLabel: "Add logo",
    route: ROUTES.OWNER.SETTINGS.absPath,
    icon: <Camera size={18} />,
  },
  menu: {
    label: "Create your first menu",
    description: "Add items by hand or snap a photo with AI Snap.",
    ctaLabel: "Create",
    route: ROUTES.OWNER.MENU_ADD.absPath,
    icon: <Utensils size={18} />,
  },
  tables: {
    label: "Add your tables",
    description: "Each table gets its own QR code.",
    ctaLabel: "Add tables",
    route: ROUTES.OWNER.TABLES.absPath,
    icon: <QrCode size={18} />,
  },
  staff: {
    label: "Invite your kitchen team",
    description: "Add staff so the kitchen gets order alerts.",
    ctaLabel: "Add staff",
    route: ROUTES.OWNER.SETTINGS_STAFF_INVITE.absPath,
    icon: <Users size={18} />,
  },
};

/** Presentation for an unknown step id the backend might add before the FE knows it — shown with a
 * generic label/icon pointing at settings, so a new backend step never crashes or renders blank. */
const FALLBACK_STEP_META: StepMeta = {
  label: "Finish set-up",
  description: "Complete this step to finish setting up.",
  ctaLabel: "Open",
  route: ROUTES.OWNER.SETTINGS.absPath,
  icon: <Camera size={18} />,
};

/** Compact NGN label for the chart axis + tooltip, e.g. ₦120k / ₦1.2m (Figma y-axis style). */
function ngnShort(minor: number): string {
  const naira = minor / 100;
  if (naira >= 1_000_000) return `₦${trimZero(naira / 1_000_000)}m`;
  if (naira >= 1_000) return `₦${trimZero(naira / 1_000)}k`;
  return `₦${Math.round(naira)}`;
}

/** Drop a trailing ".0" so 120.0 → "120" but 1.2 stays "1.2". */
function trimZero(n: number): string {
  return n.toFixed(1).replace(/\.0$/, "");
}

/** Average prep seconds → a human label: "45 secs", "6 mins", "6m 30s". */
function formatPrep(seconds: number): string {
  const s = Math.round(seconds);
  if (s < 60) return `${s} ${s === 1 ? "sec" : "secs"}`;
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  if (rem === 0) return `${mins} ${mins === 1 ? "min" : "mins"}`;
  return `${mins}m ${rem}s`;
}

/** Sales sub-line for a seller card: "₦9,000.00 · 2 orders this week". */
function sellerSub(item: ItemSales): string {
  return `${formatMoney(item.gross)} · ${item.orders} ${item.orders === 1 ? "order" : "orders"}`;
}

/**
 * useMaxWidth — true while the viewport is at or below `px`. For a custom stat-card breakpoint (600px)
 * that the shared `useBreakpoint()` scale (768/1024) doesn't express. SSR-safe (assumes wide until
 * mounted), updates on viewport change via `matchMedia`. (Same pattern as the setup-checklist's own
 * custom 1400/1024 stops.)
 */
function useMaxWidth(px: number): boolean {
  const query = `(max-width: ${px}px)`;
  const [matches, setMatches] = useState(() =>
    typeof window === "undefined" ? false : window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

/**
 * Owner · Dashboard (Home).
 *
 * @route /owner/dashboard
 *
 * Composition root: a date-range picker, the AI-Snap promo banner, the setup checklist (derived from
 * real existence signals), the three KPI StatCards, and the day-level sales bar chart.
 *
 * @figma-key owner.dashboard  (ai-engineering/figma/manifest.json — generated by `pnpm figma annotate`)
 * @figma-frame 173:7136 default/desktop/light
 * @figma-frame 173:6867 with-action-items/desktop/light
 * @figma-frame 176:7148 with-promo-banner/desktop/light
 * @figma-frame 2045:7080 default/tablet/light
 * @figma-frame 2045:6961 default/mobile/light
 * @figma-frame 2003:7989 default/desktop/dark
 * @figma-frame 2003:7896 with-action-items/desktop/dark
 * @figma-frame 2003:8055 with-promo-banner/desktop/dark
 * @figma-frame 2092:21023 default/tablet/dark
 * @figma-frame 2092:20998 default/mobile/dark
 */
export function DashboardScreen() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: business } = useBusinessProfile();

  // Phone (`base`, <768) reflows the header into two rows and the stat grid into 1-full + 2 (Figma
  // mobile 2045:6961). Tablet (`md`) + desktop (`lg`) keep the single-row header + 3-across stats.
  const bp = useBreakpoint();
  const isPhone = bp === "base";
  // note-2 #17: the Avg-prep-time / Number-of-orders pair sits side-by-side above 600px and stacks
  // (each full-width) at or below 600px. 600 isn't on the shared 768/1024 scale, so it's a local stop.
  const stackStatPair = useMaxWidth(600);
  // The greeting scales down as the viewport narrows (note-2 #13): 44px display on desktop, 34px
  // heading on tablet (Figma 2045:7086) and phone (Figma 2045:6978).
  const titleSize = bp === "lg" ? "display" : "heading";

  const [range, setRange] = useState<ReportRange>("7d");
  // The AI-Snap promo banner (Figma 176:7300) lives on Home, dismissible for the session.
  const [showBanner, setShowBanner] = useState(true);

  const summaryQ = useSummary(range);
  const compareQ = useSummaryCompare(range);
  const salesQ = useSales(range);
  const itemsQ = useSalesItems(range);
  const prepQ = usePrepTime(range);
  const onboardingQ = useOnboarding();

  const today = new Date().toDateString();
  const todayIndex = useMemo(
    () =>
      (salesQ.data ?? []).findIndex(
        (p) => new Date(p.day).toDateString() === today,
      ),
    [salesQ.data, today],
  );
  const salesData = useMemo(
    () =>
      (salesQ.data ?? []).map((p, i) => ({
        // Figma labels the current day "Today" rather than its date.
        label: i === todayIndex ? "Today" : dayLabel(p.day),
        value: Number(p.gross.amount),
      })),
    [salesQ.data, todayIndex],
  );
  // Real first name from the restored session; a generic "there" only until /auth/me resolves (never
  // a fabricated name).
  const greetingName = user?.name?.split(" ")[0] ?? "there";

  // Avg prep time, real: "—" until there's at least one completed ticket in the window (readyTickets
  // is 0 on a business that hasn't cooked anything yet), otherwise m:ss-ish minutes.
  const prep = prepQ.data;
  const prepValue =
    prep && prep.readyTickets > 0 ? formatPrep(prep.avgPrepSeconds) : "—";
  const prepDelta =
    prep && prep.readyTickets > 0
      ? `Across ${prep.readyTickets} ${prep.readyTickets === 1 ? "order" : "orders"}`
      : "No completed orders yet";

  // Best / lowest selling item, real: the backend's top/lowest pointers (null when no sales).
  const bestSeller = itemsQ.data?.top ?? null;
  const lowestSeller = itemsQ.data?.lowest ?? null;

  // The setup checklist is driven by GET /owner/onboarding: the backend decides which steps exist and
  // whether each is `done` (note-2 task 11 — the logo step now ticks only when a logo is actually set,
  // instead of the old hardcoded `done: true`). The FE only maps each step `id` to its presentation.
  const steps: SetupStep[] = useMemo(
    () =>
      (onboardingQ.data?.steps ?? []).map((s) => {
        const meta = STEP_META[s.id] ?? FALLBACK_STEP_META;
        return { id: s.id, done: s.done, ...meta };
      }),
    [onboardingQ.data],
  );
  // Setup card (A-04): checklist while any step is open; the moment every step is done it flips to a
  // one-time "You're all set" card, which we persist as dismissed straight away so the NEXT visit has no
  // card at all. `celebrating` keeps it on screen for the rest of this visit even after the dismissal
  // lands (the mutation does not touch the onboarding query).
  const cardState = setupCardState(onboardingQ.data);
  const dismissOnboarding = useDismissOnboarding();
  const [celebrating, setCelebrating] = useState(false);
  const [celebrationClosed, setCelebrationClosed] = useState(false);
  useEffect(() => {
    if (cardState !== "all-set" || celebrating) return;
    setCelebrating(true);
    dismissOnboarding.mutate();
  }, [cardState, celebrating, dismissOnboarding]);
  const showChecklist = cardState === "steps";
  const showAllSet = (cardState === "all-set" || celebrating) && !celebrationClosed;

  const deltas = compareQ.data?.deltas;
  const busiest = useMemo(() => busiestDay(salesQ.data ?? []), [salesQ.data]);

  return (
    <Box
      style={{
        width: "100%",
        // Phone: no inset here — the single mobile gutter (16px side / 32px top+bottom) lives on the
        // owner shell wrapper for this route, so the content stays single-padded (go-live note-2 #4:
        // the old double-padding looked tight). Tablet/desktop keep the generous inset.
        paddingInline: isPhone ? 0 : "clamp(24px, 6vw, 96px)",
        paddingTop: isPhone ? 0 : 48,
        paddingBottom: isPhone ? 0 : 64,
      }}
    >
      <Stack gap={8}>
        {isPhone ? (
          // Phone: title on its own line; then the date picker + download button. Per note-2 #38 these
          // two ALWAYS stay side-by-side (never stacked) at every width — only the button's label
          // shortens to "Download" below 420px so the full label + the picker still fit on one row.
          <Stack gap={4}>
            <Text as="h1" size={titleSize} weight="medium">
              Welcome back, {greetingName}
            </Text>
            <Row gap={3} align="center">
              <Box style={{ flexShrink: 0 }}>
                <DateRangePicker
                  value={range}
                  onChange={(v) => setRange(v as ReportRange)}
                  options={RANGES}
                />
              </Box>
              <Box style={{ flex: 1, minWidth: 0 }}>
                <Allow perm="dashboard.sales-report.download">
                  <Button
                    variant="primary"
                    leftIcon={<Download size={16} />}
                    onClick={() => navigate(ROUTES.OWNER.REPORTS.absPath)}
                    fullWidth
                  >
                    Download sales report
                  </Button>
                </Allow>
              </Box>
            </Row>
          </Stack>
        ) : (
          <Row gap={3} align="center">
            <Text as="h1" size={titleSize} weight="medium">
              Welcome back, {greetingName}
            </Text>
            <Spacer grow />
            <DateRangePicker
              value={range}
              onChange={(v) => setRange(v as ReportRange)}
              options={RANGES}
            />
            <Allow perm="dashboard.sales-report.download">
              <Button
                variant="primary"
                leftIcon={<Download size={16} />}
                onClick={() => navigate(ROUTES.OWNER.REPORTS.absPath)}
              >
                Download sales report
              </Button>
            </Allow>
          </Row>
        )}

        {/* AI-Snap promo banner (Figma 176:7300), above the setup checklist as in the original
            dashboard. Full-width, dismissible for the session. */}
        {showBanner ? (
          <Allow perm="aisnap.use">
            <PromoBanner onDismiss={() => setShowBanner(false)} />
          </Allow>
        ) : null}

        {/* Setup card (Figma 173:6867), driven by GET /owner/onboarding: the checklist while any step is
            open, a one-time "You're all set" card when the last one lands, then nothing (A-04). */}
        {showAllSet ? (
          <SetupComplete
            businessName={business?.name ?? "your restaurant"}
            onClose={() => setCelebrationClosed(true)}
          />
        ) : null}
        {showChecklist ? (
          <SetupChecklist
            businessName={business?.name ?? "your restaurant"}
            steps={steps}
          />
        ) : null}

        <QueryState query={summaryQ} skeleton={<DashboardSkeleton />}>
          {(summary) => (
            <Stack gap={8}>
              {(() => {
                // The three KPI cards, built once. Figma: 3-across on tablet/desktop; on phone the Gross
                // sales card is full-width and the other two share a 2-col row (2045:6961).
                const grossCard = (
                  <StatCard
                    selected
                    label="Gross sales"
                    value={formatMoneyWhole(summary.gross)}
                    delta={deltaText(deltas?.gross, "from yesterday")}
                    deltaDirection={deltaDir(deltas?.gross)}
                    style={{ width: "100%" }}
                  />
                );
                const prepCard = (
                  // Avg prep time, real (GET /owner/reports/prep-time): ready_at − started_at over
                  // completed tickets. Honest "—" until there's data.
                  <StatCard
                    label="Avg prep time"
                    value={prepValue}
                    delta={prepDelta}
                    style={{ width: "100%" }}
                  />
                );
                const ordersCard = (
                  <StatCard
                    label="Number of orders"
                    value={String(summary.orders)}
                    delta={deltaText(deltas?.orders, "from yesterday")}
                    deltaDirection={deltaDir(deltas?.orders)}
                    style={{ width: "100%" }}
                  />
                );
                return isPhone ? (
                  <Stack gap={4}>
                    {grossCard}
                    {/* note-2 #17: side-by-side above 600px, stacked full-width at ≤600px. */}
                    {stackStatPair ? (
                      <Stack gap={4}>
                        {prepCard}
                        {ordersCard}
                      </Stack>
                    ) : (
                      <Grid cols={2} gap={4}>
                        {prepCard}
                        {ordersCard}
                      </Grid>
                    )}
                  </Stack>
                ) : (
                  <Grid cols={3} gap={4}>
                    {grossCard}
                    {prepCard}
                    {ordersCard}
                  </Grid>
                );
              })()}

              <Stack gap={5}>
                <Row align="center">
                  <Text size="body-lg" tone="text-muted">
                    Gross sales this week
                  </Text>
                  <Spacer grow />
                  {busiest ? (
                    <Text size="body-sm" tone="text-muted">
                      Busiest day: {busiest}
                    </Text>
                  ) : null}
                </Row>
                <QueryState
                  query={salesQ}
                  skeleton={<Skeleton height={256} width="100%" rounded="md" />}
                  empty={
                    <EmptyState
                      icon={<BarChart2 size={22} />}
                      title="No sales in this period yet"
                      message="Your daily sales will chart here once guests start paying."
                      minHeight={256}
                    />
                  }
                  isEmpty={() => salesData.length === 0}
                >
                  {() => (
                    <Chart
                      type="bar"
                      data={salesData}
                      highlightIndex={todayIndex >= 0 ? todayIndex : undefined}
                      highlightTooltip
                      formatValue={ngnShort}
                      yAxis
                      height={256}
                      label="Gross sales this week"
                    />
                  )}
                </QueryState>
              </Stack>

              {/* Best / lowest selling item, real (GET /owner/reports/sales/items top/lowest). Honest
                "—/No sales yet" when the window has no paid sales. 2-across on tablet/desktop,
                stacked on phone (Figma mobile 2045:6961). */}
              <Grid cols={{ base: 1, md: 2 }} gap={4}>
                <SellerCard
                  caption="Best selling item"
                  name={bestSeller?.name ?? "—"}
                  sub={
                    bestSeller
                      ? sellerSub(bestSeller)
                      : "No sales in this period yet"
                  }
                />
                <SellerCard
                  caption="Lowest selling item"
                  name={lowestSeller?.name ?? "—"}
                  sub={
                    lowestSeller
                      ? sellerSub(lowestSeller)
                      : "No sales in this period yet"
                  }
                />
              </Grid>
            </Stack>
          )}
        </QueryState>
      </Stack>
    </Box>
  );
}

function dayLabel(day: string): string {
  return new Date(day).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
  });
}

/** The label of the highest-grossing day in the period (Figma "Busiest day: …"). */
function busiestDay(
  points: ReadonlyArray<{ day: string; gross: { amount: string | number } }>,
): string | null {
  if (points.length === 0) return null;
  const top = points.reduce((a, b) =>
    Number(b.gross.amount) > Number(a.gross.amount) ? b : a,
  );
  return new Date(top.day).toLocaleDateString("en-NG", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

/** A signed percent delta → the stat card's trend text, e.g. "+15.5% vs prev. period". */
function deltaText(
  pct: SummaryDelta["gross"] | undefined,
  suffix: string,
): string | undefined {
  if (pct === null || pct === undefined) return undefined;
  const sign = pct > 0 ? "+" : "";
  return `${sign}${pct.toFixed(1)}% ${suffix}`;
}

/** Map a signed delta to the StatCard trend arrow direction. */
function deltaDir(
  pct: SummaryDelta["gross"] | undefined,
): "up" | "down" | "neutral" {
  if (pct === null || pct === undefined || pct === 0) return "neutral";
  return pct > 0 ? "up" : "down";
}
