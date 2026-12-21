# CLAUDE.md — working in `web/`

Operational guide for any agent or session working in this monorepo. The **normative law** is in
[`rules.md`](./rules.md) — read it first; where it and this file disagree, `rules.md` wins. This file
is how to *do* the work: setup, hygiene, what lives where, and the engineering rules carried over from
Feranmi's frontend constitution.

SKILL to stick to: /Users/feranmi/codebases/2026/dockito/personas/frontend-master.md

---

## What this is

`web/` is the Servd frontend: a **pnpm + Nx monorepo**. All five role apps plus the accounts app have
been **fully migrated here** from the old `/Users/feranmi/codebases/2027/frontend` SPA.

> **The one rule above all:** never touch `/Users/feranmi/codebases/2027/frontend`. It is read-only
> reference you *read* to learn original design and behavior. All work happens in `web/`.

The port is complete: the design-system library (`@servd/ui`), the data layer (`@servd/api` +
`@servd/core`), and every app's screens are in place, green, and browser-verified. Ongoing work is
feature work, resilient-UI/responsiveness passes, and go-live hardening — not scaffolding.

---

## Layout

```
web/
  package.json  pnpm-workspace.yaml  .npmrc  nx.json  tsconfig.base.json  eslint.config.mjs
  rules.md  CLAUDE.md
  tools/eslint/no-tailwind-in-screens.mjs   ← the screen lint rule (servd/no-tailwind-in-screens)
  packages/
    core/   @servd/core   — pure TS. types, money/currency, SV-* code registry, ROUTES, env schema, cn.
    api/    @servd/api     — browser data. apiClient (+ USE_MOCK seam), EP endpoints, react-query,
                             SSE, auth/token + audience decode. The ONLY place networking lives.
    ui/     @servd/ui      — React + Tailwind v4. The whole design system: primitives, components,
                             layout primitives, tokens, stories, the `servd ui` CLI. Also holds the
                             icon proxy at `src/icons/` (over @remixicon/react), aliased as @icons.
    icons/  @servd/icons   — generated icon set + gallery (standalone package; not the @icons proxy).
  apps/
    guest   owner   kitchen   waiter   admin   accounts   (the shipping apps)
    ui-preview                                             (the design-system gallery)
```

Each app follows Feature-Sliced Design: `apps/<app>/src/features/<feature>/` with
`<feature>-screen.tsx`, `api/`, `widgets/`, `types/`, `providers/`, `guards/`, `index.ts`.

---

## Setup & commands

```bash
pnpm install                      # install (first time / after dep changes). Node ≥ 20, pnpm 11.

# Design-system CLI (the agent contract — read context from here, not source)
pnpm servd ui list                # list components
pnpm servd ui show Button --json  # a component's props/states/tokens as JSON
pnpm servd ui find --token brand  # find components by token / audience / kind
pnpm servd ui check               # validate every *.context.md (CI gate)

# Nx targets
pnpm typecheck                    # nx run-many -t typecheck (all projects)
pnpm lint                         # nx run-many -t lint (boundaries + no-tailwind gate)
pnpm build                        # nx run-many -t build
pnpm test                         # nx run-many -t test

# Run an app (Vite dev). Ports:
npx nx dev owner        # :5174        npx nx dev guest     # :5173
npx nx dev kitchen      # :5175        npx nx dev waiter    # :5176
npx nx dev admin        # :5177        npx nx dev accounts  # :5178
npx nx dev ui-preview   # :5180  ← the design-system gallery
```

> Build packages before typechecking an app. Nx does this via `dependsOn: ^build`; raw `tsc` on an app
> needs `core`/`api`/`ui`/`icons` built first so their `dist/*.d.ts` exist. Vite aliases resolve
> `@servd/*` to **source** for fast HMR, but typecheck uses the built `dist` via project references.

---

## The dependency graph (Nx-enforced via `eslint.config.mjs`)

```
apps (type:app)        → @servd/ui, @servd/api, @servd/core
@servd/ui  (type:ui)   → @servd/core ONLY   (+ @remixicon/react)   (NO ui → api)
@servd/api (type:api)  → @servd/core ONLY
@servd/core (type:core)→ nothing (pure TS: no React, no DOM w/o a `typeof window` guard)
```

- **An app may never import another app.** Shared logic goes to a package first.
- **`@servd/ui` has no networking, no `@servd/api`, no business logic.** Data comes in via props.
- `@nx/enforce-module-boundaries` enforces this. `@icons` is the allowed alias into the icon proxy
  that lives inside `@servd/ui` (`packages/ui/src/icons/index.ts`).

---

## The non-negotiables (these override deadline, preference, convenience)

1. **No `any`.** Ever. Use `unknown` + narrowing, generics, interfaces, or discriminated unions.
2. **No Tailwind in screens.** Any Tailwind utility under `apps/*/src/features/**` is a lint error —
   *including layout* (`flex/grid/gap`). See the styling section below.
3. **No direct data fetching in components, and no `useEffect` + `fetch`.** All server state goes
   through **TanStack Query** (`useQuery`/`useMutation`) hooks in an `api/` folder. A bare
   `useEffect + fetch` double-fires in StrictMode and breaks loading states — it is never allowed.
4. **No cross-feature / cross-app imports.** Features talk via URL params, query invalidation, or
   explicitly-passed context. Apps never import from apps.
5. **No hardcoded secrets** or environment-specific strings in source. Config goes through the env
   schema in `@servd/core`.
6. **No inline error swallowing** (`catch (e) {}`). Handle every error with intent.
7. **Build the UI first, then compose.** A screen is composition + data/state only (see below).
8. **No emoji for iconography** — use `@icons`. **Inline errors over toasts** for anything actionable.

---

## Build-UI-first: screens compose, they don't style

This is the core workflow and it is strict:

- **A screen/part needs a piece of UI → first check `@servd/ui`** (`pnpm servd ui find`). If it exists,
  use it. **If it does not exist, build it into the shared UI library first, then use it.** Never
  reach for raw Tailwind in a screen to fill a gap.
- Where does the new component go?
  - Presentational → `@servd/ui` (a real component with a `*.context.md`).
  - Needed by one app only → that app's `features/*/widgets` (still **zero Tailwind** — compose
    `@servd/ui` primitives).
  - Has data/network → it is not a UI component. Split: the logic goes to `api/`, the view stays dumb.
- **Pages always compose components or composables.** A screen's JSX = layout primitives +
  `@servd/ui` components/widgets + data/state wiring. Nothing else.
- Screens get layout from `@servd/ui` **layout primitives** (`<Box>/<Flex>/<Stack>/<Row>/<Grid>/
  <Spacer>/<Center>`), which take **token-only props**. `className` in a screen may only be absent or
  a passthrough prop.

### Adding a component to `@servd/ui`
1. `cp -r packages/ui/src/_templates/component packages/ui/src/components/<kebab-name>` (or under
   `primitives/`). Rename files + exports.
2. Implement it — match the original in `frontend/src/ui/`; write Tailwind in **v4 shorthand** against
   the theme (`bg-brand`, `text-text-muted`, `rounded-pill`), never arbitrary `bg-[var(--color-...)]`.
   Use `cn` from `@servd/core`, layout primitives for structure, `@icons` for icons. Derive props from
   **real `frontend/` call sites** (grep them) and cite the variants in the context doc.
3. Fill `<name>.context.md` — required frontmatter: `name, kind, status, audience, since, props,
   states` (`figma:` may be `TBD`). Every `props` name must exist in the TS props.
4. Add `<name>.story.tsx` (default-export a `StoryModule`) so it appears in the preview.
5. Export it from `packages/ui/src/index.ts`.
6. Green it: `pnpm servd ui check` → `pnpm typecheck && pnpm lint && pnpm build`.
7. Verify it in the preview (`npx nx dev ui-preview`, :5180) against the old `frontend/` look.

`Button` (`packages/ui/src/primitives/button/`) is the worked example of every step.

### Composability over boolean-prop sprawl
When a screen needs a richer version of a shared component, **make a separate composable component** —
don't keep bolting booleans onto the shared one. (Standing decision for this codebase.)

---

## Styling / theming (Tailwind v4 — this bit the migration)

- **Tailwind lives only in `@servd/ui`.** Nowhere else.
- Raw design tokens: `packages/ui/src/tokens/tokens.css` (light + dark, copied verbatim from
  `frontend/`). **Do not edit — it is the design truth.**
- Tailwind entry: `packages/ui/src/tokens/theme.css`. Each app imports it once
  (`import '@servd/ui/tokens/theme.css'`; the preview uses `@ui-src`). It maps **every** token into
  `@theme` and declares `@source '../**/*.{ts,tsx}'` so Tailwind scans the whole `@servd/ui` package.
- **Why `@source` matters:** Tailwind v4 auto-detects content relative to the app root and does *not*
  reach `@servd/ui` from inside an app. Without `@source`, utilities used in components are never
  generated and components render unstyled.
- **Need a utility that doesn't exist (`bg-foo`)?** Add the `--color-foo` mapping to `theme.css`'s
  `@theme`. The map is a superset of the tokens, so there is always a shorthand — never fall back to
  arbitrary values.
- **Light mode only.** Do not add dark-mode variants in anything you generate for Feranmi.

The no-Tailwind-in-screens rule (`servd/no-tailwind-in-screens`) is **`error`** for all five role apps
(`apps/{guest,owner,kitchen,waiter,admin}/src/features/**`) in `eslint.config.mjs`'s `ERROR_PATHS`.
When a new app area reaches zero Tailwind, add its glob there to lock it in.

---

## Data, state & FSD (carried from the frontend constitution)

### State layers — pick the narrowest that fits
| Layer | Where | Tool |
|---|---|---|
| Server state | feature `api/` hooks | **TanStack Query only** |
| Feature state | `providers/` | React Context + `useState` |
| Screen state | the screen | `useState` / `useReducer` |
| URL state (bookmarkable: tabs, filters, pagination) | route/search params | React Router |

No Redux, no Zustand, no MobX. Never duplicate server state into local `useState`.

### FSD layers
- **`<feature>-screen.tsx`** — composition root. Reads like a table of contents: guards → providers →
  data resolver → content. Almost no logic itself; lazy-loaded via the route file.
- **`parts/`** — screen-specific sections, not reused outside the screen. May nest `parts/`/`helpers/`.
- **`widgets/`** — reused across screens *within* the same feature (still zero Tailwind).
- **`api/`** — TanStack Query hooks. **Always export query keys as named constants** for explicit
  invalidation. `EP` endpoint constants come from `@servd/api`; never inline a URL.
- **`providers/`** — feature context. Context hooks throw a descriptive error when used outside their
  provider.
- **`guards/`** — the single place route access is decided; redirect with `replace`.
- **`helpers/`** — pure functions, one per file, hyphenated. **`utils/`** — stateful hooks.
- **Routes** come from `ROUTES` in `@servd/core`; never inline a path string.

### Conventions
- **Files/folders:** kebab-case. `<feature>-screen.tsx`, `use-<resource>.ts`, `<feature>-provider.tsx`,
  `<name>.context.md`, `<helper>.ts`. Components inside parts can be PascalCase.
- **Barrels only at boundaries:** the package barrel and each component's / feature's `index.ts`.
  No deep barrels inside a folder (they cause circular imports and kill tree-shaking).
- **Props are externalized interfaces** named `<Component>Props`, `Readonly<…>` where practical — no
  inline prop types.
- **Icons:** `import { X } from '@icons'` — never from `@remixicon/react` directly. `@icons` is the
  proxy at `packages/ui/src/icons/index.ts`; all 158 call sites route through it, keeping an icon-lib
  swap a one-file change. (The `@servd/icons` package is a separate generated set, not this proxy.)
- **Conditional rendering:** use meemaw's `<Show when>` and `<Repeat each>` — never `&&` (renders `0`)
  or bare `.map()`.
- **Keep components under ~200 lines**; extract parts/sub-components past that.

---

## Money, types & contracts

- Money travels as **`amount` + `currencyCode`** everywhere; the UI converts via a rates config
  endpoint. NGN-only today, but built multi-currency — don't hardcode `₦` or assume one currency.
- For large money values, treat JSON numbers as lossy: serialize/parse big amounts as strings.
- Fields from outside the codebase (API responses) are typed by the schema but not *guaranteed* at
  runtime — use `?.` until parsed. `noUncheckedIndexedAccess` is on: `items[0]` is `T | undefined`.
- With `exactOptionalPropertyTypes`, `{ key: undefined }` ≠ absent — build optional objects with
  conditional spread, not `?? undefined`.

---

## Hard lessons (don't re-learn these)

- **Unstyled component?** Tailwind isn't scanning `@servd/ui` — check the `@source` in `theme.css`.
- **`@servd/ui/tokens/theme.css` "not a directory"?** The alias is a *file*; import via that exact
  path (apps) or `@ui-src/tokens/theme.css` (preview).
- **`tsc rootDir` / cross-package errors?** Build deps first; typecheck uses `dist`, not source paths.
- **Bad response from an endpoint that "clearly exists"?** Check the `EP` constant against the real
  backend route before debugging the body. Don't `.json()` a 204. Treat 202 as "Processing", not
  "Success". A blank icon = wrong icon name (verify it exists in the proxy).
- **New component missing from the :5180 gallery nav?** An orphaned Vite process can outlive
  `nx dev ui-preview` and keep serving a stale glob: `lsof -ti:5180 | xargs kill`, then restart.
- **Internal deps** use `workspace:*` (never a semver range). `.npmrc` sets
  `minimum-release-age=10080` (no dep version <7 days old) — never lower it.
- **Dev OTP in prod is intentional** (Feranmi-approved QA choice). Don't re-flag it as a bug.

---

## Starting a task

1. Read the relevant area of `web/` (and the original in `frontend/` for design/behavior) to see where
   the work fits and what already exists.
2. Write a short technical implementation plan against the rules above.
3. Implement: build any missing UI into `@servd/ui` first, wire data through `@servd/api` TanStack
   hooks, compose the screen with zero Tailwind.
4. Green it: `pnpm servd ui check` (if UI changed) → `pnpm typecheck && pnpm lint && pnpm build`, and
   verify the screen against the original.

### Out of scope for everyone
Editing `frontend/`. Visual redesign or token changes (`tokens.css` is fixed). Changing
`@servd/api`/auth/SSE/business-logic behavior while porting. Dark mode. Report gaps instead of
silently working around them.
