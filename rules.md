# Servd `web/` — Rules (normative)

This is the law for everyone working in `web/`: the foundation, the component-rewrite agent (Agent 1),
the screen-extraction agent (Agent 2), and any future session. It is derived from Feranmi's frontend
constitution (`/Users/feranmi/codebases/2026/dockito/personas`) and sprint 007's RFCs. Where a sprint
RFC and this file disagree, **this file wins** — raise the conflict.

## 0. The one rule above all
**Never touch `/Users/feranmi/codebases/2027/frontend`.** It is read-only reference. All work happens
in `web/`. You read `frontend/` to learn design and behavior; you never edit it.

## 1. Monorepo shape
- pnpm workspaces + Nx. Packages in `packages/*`, apps in `apps/*`. Internal deps use `workspace:*`.
- Node ≥ 20. `.npmrc` sets `minimum-release-age=10080` (never install a dep version <7 days old).
- Three packages: `@servd/core` (pure TS), `@servd/api` (browser data), `@servd/ui` (React+Tailwind).
- Six apps: `guest`, `owner`, `kitchen`, `waiter`, `admin`, `ui-preview`.

## 2. The dependency graph (Nx-enforced — see eslint.config.mjs)
```
apps (type:app) → @servd/ui, @servd/api, @servd/core
@servd/ui (type:ui)  → @servd/core ONLY   (NO ui → api)
@servd/api (type:api) → @servd/core ONLY
@servd/core (type:core) → nothing (pure TS: no React, no DOM without a typeof window guard)
```
- An app may **not** import another app.
- `@servd/ui` has **no** networking, no `@servd/api`, no business logic. Data comes in via props.
- `@nx/enforce-module-boundaries` enforces this. `@icons` is an allowed internal alias to `@servd/ui`.

## 3. Zero Tailwind in screens (no allow-list)
- Any Tailwind utility string under `apps/*/src/features/**` is a lint violation — **including layout**
  (`flex/grid/gap/col-*`). No allow-list.
- Screens get layout from `@servd/ui` layout primitives (`<Box>/<Flex>/<Stack>/<Row>/<Grid>/<Spacer>/
  <Center>`), which take **token-only props**. A screen's JSX = layout primitives + components +
  data/state. `className` in a screen may only be absent or a prop passthrough.
- The rule (`servd/no-tailwind-in-screens`, in `tools/eslint/`) starts as a **warning**; it flips to
  **error per app-area** as each area reaches zero. **All** areas must be at `error` before the
  rebuild is done.

## 4. Components
- **Folder-per-component**: `components/<name>/` (or `primitives/<name>/`) with `index.ts` (the only
  public surface) + `<name>.tsx` (impl) + `<name>.context.md` + optional `<name>.story.tsx`.
- **Barrels only at boundaries**: the package barrel (`src/index.ts`) and each component's `index.ts`.
  No deep barrels inside a component folder.
- **Compound families** export a namespace: `export const Table = Object.assign(Root, { Cell })`.
- **Tailwind lives only in `@servd/ui`**, written in **v4 shorthand** against the theme (`bg-brand`,
  `text-text-muted`, `rounded-pill`) — never `bg-[var(--color-...)]` arbitrary values.
- Use `cn` from `@servd/core`. Use `@icons` for icons.
- **≥2-apps rule**: presentational + used by ≥2 apps → `@servd/ui`; used by one app → that app's
  `features/*/widgets` (still zero Tailwind); has data/network → not a UI component (split the logic).
- **Every component has a valid `*.context.md`** (see §6) and, to appear in the preview, a
  `*.story.tsx`. `servd ui check` must pass.
- **Props from real usage**: derive a component's props from how `frontend/` screens actually use the
  equivalent — grep the call sites, cover the real variants, cite them in the context doc.

## 5. Theming / Tailwind v4 (read this — it bit the foundation)
- Raw design tokens live in `packages/ui/src/tokens/tokens.css` (light + dark, copied verbatim from
  `frontend/`; **do not edit** — it's the design truth).
- The Tailwind entry is `packages/ui/src/tokens/theme.css`. Every app imports it once
  (`import '@servd/ui/tokens/theme.css'` — apps alias this exact path; the preview uses `@ui-src`).
  It `@import`s tokens.css, loads Tailwind, maps **every** token into `@theme`, and declares
  `@source '../**/*.{ts,tsx}'` so Tailwind scans the whole `@servd/ui` package.
- **Why `@source` matters:** Tailwind v4 auto-detects content relative to the app root and does NOT
  reach `@servd/ui` from inside an app. Without the `@source`, utilities used in components are never
  generated and components render unstyled. If you add a new top-level source dir in `@servd/ui`,
  make sure `@source` still covers it.
- **Complete `@theme` is the fix for the old 422 warnings.** The old frontend's `@theme` was
  incomplete (missing `action-secondary-hover`, `action-ghost-hover`, `brand-hover`), which forced
  screens into `bg-[var(--color-...)]`. Here the map is a superset — there is always a shorthand.
  If you add a token that a component needs as a utility, add its mapping to `theme.css`.

## 6. `*.context.md` + the `servd ui` CLI
- Frontmatter required keys: `name, kind, status, audience, since, props, states`. `figma` may be
  `TBD` (sprint 006 reconciles) — it's a warning, not an error.
- `props` is a list of `{ name, type, default }`. Every `name` must exist in the component's TS props.
- Agents retrieve component context via the CLI, **not** by reading source:
  `pnpm servd ui show <Name> --json` (props/states/tokens), `list`, `find --token|--audience|--kind`,
  `check` (CI gate). The CLI reads only `*.context.md`.

## 7. Data, types, routing (migration)
- Data fetching is **react-query only**, and lives in `@servd/api` (query keys + envelope unwrap) and
  app features — never in `@servd/ui`.
- Shared types, money helpers, the `SV-*` code registry, route helpers, and the env schema live in
  `@servd/core`.
- Ported screens must preserve behavior exactly: same endpoints, handlers, routes, SSE, optimism.

## 8. TypeScript / tooling notes
- TS is strict incl. `noUncheckedIndexedAccess`, `noUnusedLocals/Parameters`, `noImplicitReturns`.
- Packages use **project references** and emit `dist/*.d.ts`; apps reference the built packages
  (`paths` → `dist`), while Vite aliases resolve `@servd/*` to **source** for fast HMR. So: build the
  packages before an app typecheck (`nx` handles the `dependsOn: ^build`).
- TS version is `~5.7` (the stable line Nx 20 + typescript-eslint target). The old frontend's
  `package.json` listed a non-existent `~7.0`; don't copy that.
- Lint is **ESLint** here (needed for `@nx/enforce-module-boundaries` and the custom rule), not the
  old frontend's oxlint.

## 9. Coordination with sprint 006 (Figma)
- Sprint 006 annotates `frontend/` with Figma node ids (`t5MZFVZAArNfdpuB8L1WZd`). Carry each
  screen/component's node id into the component's `*.context.md` `figma:` field; if 006 hasn't reached
  it, leave `figma: TBD`. Never edit 006's annotations.

## 10. What's out of scope for everyone
- Editing `frontend/`. Visual redesign. Token changes (tokens.css is fixed). Changing
  `@servd/api`/auth/SSE/business-logic behavior. Editing another track's deliverables (report gaps).
