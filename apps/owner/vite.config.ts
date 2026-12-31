import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

// @servd/* resolve to package source; Vite transpiles them in-app (fast HMR, no prebuild).
const r = (p: string) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  plugins: [react(), tailwind()],
  resolve: {
    alias: {
      '@servd/core': r('../../packages/core/src/index.ts'),
      '@servd/cosmos': r('../../packages/cosmos/src/index.ts'),
      '@servd/api': r('../../packages/api/src/index.ts'),
      '@servd/ui/tokens/theme.css': r('../../packages/ui/src/tokens/theme.css'),
      '@servd/ui': r('../../packages/ui/src/index.ts'),
      '@icons': r('../../packages/ui/src/icons/index.ts'),
    },
    // Force a SINGLE instance of each workspace package across every importer. Without this, Vite could
    // evaluate @servd/core twice — once as a pre-bundled dep of @servd/api, once as the aliased source
    // module @servd/ui imports — giving two separate module instances. That split the toast store: api's
    // emitToast wrote one copy's queue while @servd/ui's ToastProvider (useSyncExternalStore) read the
    // other's, so the global read-error toast never rendered (sprint 010). dedupe collapses resolution
    // to one module; optimizeDeps.exclude keeps these source packages out of the pre-bundle entirely.
    dedupe: ['@servd/core', '@servd/cosmos', '@servd/api', '@servd/ui'],
  },
  optimizeDeps: {
    exclude: ['@servd/core', '@servd/cosmos', '@servd/api', '@servd/ui'],
  },
  server: { port: 5174 },
})
