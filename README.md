# Servd Web

The Servd frontend — a **pnpm + Nx monorepo** holding every role app and the shared design system
and data layer. It replaces the old `frontend/` SPA, which is now read-only reference.

## Structure

```
packages/
  @servd/core    pure TS — types, money/currency, SV-* codes, ROUTES, env schema, cn
  @servd/api     browser data — apiClient, EP endpoints, TanStack Query, SSE, auth (no UI)
  @servd/ui      the design system — React + Tailwind v4, primitives, layout, tokens, the `servd ui` CLI
  @servd/icons   generated icon set + gallery
apps/
  guest  owner  kitchen  waiter  admin  accounts   the shipping apps (Feature-Sliced Design)
  ui-preview                                        the design-system gallery
```

## Getting started

```bash
pnpm install          # Node ≥ 20, pnpm 11

npx nx dev owner      # :5174   (guest :5173 · kitchen :5175 · waiter :5176
npx nx dev ui-preview # :5180    admin :5177 · accounts :5178)
```

## Common commands

```bash
pnpm typecheck        # typecheck all projects
pnpm lint             # lint all (module boundaries + no-Tailwind-in-screens)
pnpm build            # build all
pnpm test             # run all tests

pnpm servd ui list    # explore the design system
pnpm servd ui check   # validate component docs (CI gate)
```

## Conventions (the short version)

- **Screens compose, they don't style.** No Tailwind in `apps/*/src/features/**` — build UI into
  `@servd/ui` first, then use it. Pages are layout primitives + components + data/state.
- **TanStack Query only** for server state; no `useEffect` + `fetch`.
- **No cross-app imports.** Shared logic goes into a package.
- Strict TypeScript, no `any`. Light mode only.

The full working guide is in [`CLAUDE.md`](./CLAUDE.md); the normative rules are in
[`rules.md`](./rules.md).
