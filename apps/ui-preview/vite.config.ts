import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

const r = (p: string) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  plugins: [react(), tailwind()],
  resolve: {
    alias: {
      '@servd/core': r('../../packages/core/src/index.ts'),
      '@servd/ui': r('../../packages/ui/src/index.ts'),
      '@icons': r('../../packages/ui/src/icons/index.ts'),
      // Lets the gallery glob the ui package's context docs + stories at build time.
      '@ui-src': r('../../packages/ui/src'),
    },
  },
  server: { port: 5180 },
})
