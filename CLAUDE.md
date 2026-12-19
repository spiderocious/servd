# CLAUDE.md — working in `web/`

Operational guide for any agent (or future session) in this monorepo. The **rules** are in
[`rules.md`](./rules.md); read that first. This file is how to *do* the work.

## What this is
`web/` is the Servd frontend rebuilt as a pnpm + Nx monorepo. It replaces the old
`/Users/feranmi/codebases/2027/frontend` SPA. **Never edit `frontend/`** — it's read-only reference.

Foundation status (built by sprint 007 RFC #1): the monorepo skeleton, the empty `@servd/ui` package
with **one reference component (`Button`)**, the `servd ui` CLI, the lint gate, the deployable
`apps/ui-preview` gallery, and these docs are all in place and green. Remaining work: RFC #2 (build
the rest of `@servd/ui`) and RFC #3 (port screens).

## Layout
```
web/
  package.json  pnpm-workspace.yaml  .npmrc  nx.json  tsconfig.base.json  eslint.config.mjs
  rules.md  CLAUDE.md
  tools/eslint/no-tailwind-in-screens.mjs   ← the screen lint rule
  packages/
    core/   @servd/core  — pure TS (today: cn). Migration adds money/types/codes/routes/env.
    api/    @servd/api   — browser data (empty shell). Migration adds apiClient/EP/react-query/sse/auth.
    ui/     @servd/ui    — React+Tailwind.
      src/tokens/tokens.css   (design truth, verbatim — don't edit)
      src/tokens/theme.css    (Tailwind entry: @theme map + @source. Apps import this.)
      src/icons/index.ts      (@icons proxy over @remixicon/react)
      src/primitives/button/  (THE reference component: index.ts + button.tsx + .context.md + .story.tsx)
      src/_templates/component/  (copy this for a new component)
      src/_preview/story-types.ts
      cli/servd-ui.mjs        (the context CLI)
  apps/
    guest owner kitchen waiter admin   (shells: src/features/ empty, src/app.tsx renders a Button)
    ui-preview                         (the gallery: auto-discovers *.context.md + *.story.tsx)
```

## Commands
```bash
pnpm install                      # install (first time / after dep changes)
pnpm servd ui list                # list components
pnpm servd ui show Button --json  # a component's context as JSON (the agent contract)
pnpm servd ui check               # validate every context.md (CI gate)

npx nx run-many -t typecheck      # typecheck all projects
npx nx run-many -t lint           # lint all (boundaries + no-tailwind gate)
npx nx run-many -t build          # build all
npx nx dev ui-preview             # run the design-system gallery (http://localhost:5180)
npx nx dev owner                  # run an app shell (owner on :5174, etc.)
```
Note: build the packages before typechecking an app (Nx does this via `dependsOn: ^build`; if you run
raw `tsc` on an app, build `core`/`api`/`ui` first so their `dist/*.d.ts` exist).

## How to add a component (RFC #2)
1. `cp -r packages/ui/src/_templates/component packages/ui/src/components/<kebab-name>` (or under
   `primitives/`). Rename files + exports.
2. Implement it — look at the equivalent in `frontend/src/ui/`; keep design + behavior identical;
   write Tailwind in **v4 shorthand** against the theme; use `cn` from `@servd/core`, layout primitives
   for structure. Derive props from real `frontend/` call sites (grep them).
3. Fill `<name>.context.md` (all required frontmatter; see Button's for the gold standard).
4. Add `<name>.story.tsx` (default-export a `StoryModule`) so it shows in the preview.
5. Export it from `packages/ui/src/index.ts`.
6. Green it: `pnpm servd ui check`, `npx nx run-many -t typecheck,lint,build`.
7. Verify it in the preview (`npx nx dev ui-preview`) against the old `frontend/` look.

The `Button` (`packages/ui/src/primitives/button/`) is the worked example of every step above.

## How to port a screen (RFC #3)
1. Read the old screen in `frontend/src/features/**`; screenshot its states.
2. Map each block to a `@servd/ui` component / layout primitive (`pnpm servd ui find`). No match →
   flag to Agent 1, or build an app-local `features/*/widgets` component (single-app only, still zero
   Tailwind).
3. Write the ported screen in `apps/<app>/src/features/…`: data/state + composition, **zero Tailwind**.
4. Wire data to `@servd/api` (react-query), types from `@servd/core`.
5. Verify no visual/behavioral diff vs the old screen; green typecheck/lint/build.
6. When a whole app area is clean, flip its lint path to `error` in `eslint.config.mjs` (`ERROR_PATHS`).

## Gotchas the foundation already hit (so you don't)
- **Unstyled components?** Tailwind isn't scanning `@servd/ui`. Check the `@source` in `theme.css`.
- **`index.ts/tokens/theme.css` not a directory?** The `@servd/ui` Vite alias is a file; import the
  CSS via the exact alias `@servd/ui/tokens/theme.css` (apps) or `@ui-src/tokens/theme.css` (preview).
- **`tsc rootDir` errors across packages?** Apps/packages use project references + `dist` paths, not
  source `paths`, at typecheck time. Build deps first.
- **A shorthand like `bg-foo` doesn't exist?** Add the `--color-foo` mapping to `theme.css`'s `@theme`.
- **Dark mode:** tokens.css ships light + dark; the preview has a theme toggle. Components theme via
  tokens automatically. (The preview *chrome* only partially themes — cosmetic, not a component issue.)
- **New components missing from the :5180 gallery nav (stale `import.meta.glob`)?** An orphaned Vite
  process can outlive the `nx dev ui-preview` wrapper and keep serving the old glob. Killing the nx
  process isn't enough — free the port: `lsof -ti:5180 | xargs kill`, then restart. Same applies to a
  hardcoded color that "stayed light" in dark mode: swap the literal hex for its token shorthand
  (e.g. `bg-[#efefed]` → `bg-kbd-bg`) — the old frontend had latent ones.
