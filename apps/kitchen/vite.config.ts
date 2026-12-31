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
    // Force a SINGLE instance of each workspace package across every importer — see owner/vite.config.ts.
    // Without it @servd/core evaluates twice (api's pre-bundled dep vs @servd/ui's aliased source),
    // splitting the toast store so the global read-error toast never renders (sprint 010).
    dedupe: ['@servd/core', '@servd/cosmos', '@servd/api', '@servd/ui'],
  },
  optimizeDeps: {
    exclude: ['@servd/core', '@servd/cosmos', '@servd/api', '@servd/ui'],
  },
  server: { port: 5175 },
})
