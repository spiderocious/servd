/**
 * Process-global singleton anchor.
 *
 * Under Vite's source-aliased workspace packages, `@servd/api` can evaluate TWICE in one page —
 * once via the app's alias, once via a different resolution/HMR boundary on React StrictMode's
 * mount → unmount → remount. (The owner vite.config.ts `dedupe` + `optimizeDeps.exclude` are meant
 * to force a single instance; live traces show they do not always hold on the StrictMode remount.)
 * When the module evaluates twice, every ordinary module-level `let` is DUPLICATED — so a
 * single-flight guard, a result cache, or a client singleton kept in module scope no longer dedupes
 * across the two copies. That is exactly what defeated the auth restore / refresh / SSE guards: each
 * instance had its own empty state, so wave-2 re-ran the restore, re-refreshed with an already-
 * rotated token, and opened a second /stream → spurious logout on every reload.
 *
 * The fix that is robust regardless of how many times the module evaluates: anchor the mutable
 * shared state on `globalThis` under a `Symbol.for()` key. `Symbol.for` resolves through the global
 * symbol registry, so every module copy — and every realm — gets the SAME symbol and therefore the
 * SAME state object. All guards then read and write one source of truth.
 */
const KEY = Symbol.for('servd.api.shared')

type GlobalWithShared = typeof globalThis & { [KEY]?: Record<string, unknown> }

/**
 * Returns the one shared bucket for `@servd/api`, creating it once. Callers key their own state into
 * it (e.g. `getShared().lastRefresh`). The bucket itself is the singleton; its contents are plain
 * mutable fields owned by each caller.
 */
export function getShared(): Record<string, unknown> {
  const g = globalThis as GlobalWithShared
  if (!g[KEY]) g[KEY] = {}
  return g[KEY]!
}
