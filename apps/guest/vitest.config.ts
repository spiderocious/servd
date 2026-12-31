import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// Resolve @servd/* to package source, matching vite.config.ts, so tests run against the same code
// the app bundles (no prebuilt dist needed).
const r = (p: string) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@servd/core': r('../../packages/core/src/index.ts'),
      '@servd/cosmos': r('../../packages/cosmos/src/index.ts'),
      '@servd/api': r('../../packages/api/src/index.ts'),
      '@servd/ui/tokens/theme.css': r('../../packages/ui/src/tokens/theme.css'),
      '@servd/ui': r('../../packages/ui/src/index.ts'),
      '@icons': r('../../packages/ui/src/icons/index.ts'),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: [r('./src/test/setup.ts')],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    // e2e lives under e2e/ and runs via Playwright, not Vitest.
    exclude: ['e2e/**', 'node_modules/**', 'dist/**'],
    css: false,
  },
})
