// Servd web — single root flat ESLint config.
//
// Two jobs the foundation wires here:
//   1. @nx/enforce-module-boundaries — the package dependency graph (type:app → ui/api/core,
//      type:ui → core only, no ui→api, no app→app). See foundation-rfc.md §3.1.
//   2. "no Tailwind in screens" — the local rule below. Any Tailwind-looking className literal
//      under apps/*/src/features/** is flagged. No allow-list: layout comes from @servd/ui
//      layout primitives, not utility strings. See foundation-rfc.md §6.
//
// Status today: both are WARNINGS. The screen-extraction agent (RFC #3) burns each app area to
// zero, then the rule flips to ERROR per area. All areas must reach error before the rebuild is done.

import nx from '@nx/eslint-plugin'
import tseslint from 'typescript-eslint'
import { noTailwindInScreens } from './tools/eslint/no-tailwind-in-screens.mjs'

// Toggle a feature path to `error` here as its screens reach zero Tailwind.
// e.g. 'apps/owner/src/features/**' once the owner area is clean.
const ERROR_PATHS = [
  // Kitchen app ported zero-Tailwind (sprint 007 RFC #3) — enforce it stays that way.
  'apps/kitchen/src/features/**',
  // Waiter app ported zero-Tailwind (sprint 007 RFC #3).
  'apps/waiter/src/features/**',
  // Guest app ported zero-Tailwind (sprint 007 RFC #3).
  'apps/guest/src/features/**',
  // Owner app: screens ported + resilient-UI pass (sprint 010) complete, verified zero-Tailwind.
  'apps/owner/src/features/**',
  // Admin app: screens + resilient-UI pass (sprint 010) complete, verified zero-Tailwind.
  'apps/admin/src/features/**',
]

export default tseslint.config(
  {
    ignores: ['**/dist', '**/node_modules', '**/.nx', '**/vite.config.*.timestamp*'],
  },

  // ── Parser: TypeScript + JSX for all TS/TSX files ──
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: { jsx: true },
      },
    },
  },

  // ── Nx module boundaries (the package graph) ──
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.mjs'],
    plugins: { '@nx': nx },
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          // @icons is an internal alias to a file inside @servd/ui, not a workspace package.
          allow: ['@icons'],
          depConstraints: [
            { sourceTag: 'type:app', onlyDependOnLibsWithTags: ['type:ui', 'type:api', 'type:core'] },
            { sourceTag: 'type:ui', onlyDependOnLibsWithTags: ['type:core'] },
            { sourceTag: 'type:api', onlyDependOnLibsWithTags: ['type:core'] },
            { sourceTag: 'type:core', onlyDependOnLibsWithTags: [] },
            // Apps may not depend on other apps.
            { sourceTag: 'scope:app', onlyDependOnLibsWithTags: ['type:ui', 'type:api', 'type:core'] },
          ],
        },
      ],
    },
  },

  // ── "No Tailwind in screens" (the enforcement gate) ──
  {
    files: ['apps/*/src/features/**/*.tsx', 'apps/*/src/features/**/*.ts'],
    plugins: { servd: { rules: { 'no-tailwind-in-screens': noTailwindInScreens } } },
    rules: {
      'servd/no-tailwind-in-screens': 'warn',
    },
  },

  // ── Per-area escalation to error (append paths as each area is cleaned) ──
  // The `servd` plugin is already registered on the warn block above; re-registering it here is a
  // config error in ESLint 9 ("Cannot redefine plugin"), so this block only overrides the severity.
  ...ERROR_PATHS.map((glob) => ({
    files: [glob],
    rules: { 'servd/no-tailwind-in-screens': 'error' },
  })),
)
