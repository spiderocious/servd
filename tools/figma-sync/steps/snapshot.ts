import { existsSync, readdirSync, rmSync } from 'node:fs'
import type { ComponentMeta, Config, Inventory, Snapshot } from '../lib/contract.ts'
import { BlockedError, NothingToDo } from '../lib/errors.ts'
import type { FigmaRest } from '../lib/figma-rest.ts'
import { log, readJson, readJsonOr, writeJson } from '../lib/io.ts'
import { componentIds, hashTree, normalize, texts } from '../lib/normalize.ts'
import { P } from '../lib/paths.ts'
import { chunk } from './inventory.ts'

export interface SyncState {
  lastSnapshotVersion: string | null
  previousSnapshotVersion: string | null
  history: Array<{ version: string; completedAt: string; frames: number; source: string }>
  /** MCP exports already imported (pageId|mode|exportedAt) — so --from-transcript never double-imports. */
  importedExports?: string[]
  /** Sync run id while REST is throttled (see import-mcp currentVersion); cleared when the run completes. */
  pendingRun?: string
}

export function loadState(): SyncState {
  return readJsonOr<SyncState>(P.state, { lastSnapshotVersion: null, previousSnapshotVersion: null, history: [] })
}

/**
 * `snapshot` — normalized subtree per frame for the current Figma version (sprint 018 §5/§6.4).
 * Version gate first: if the file hasn't changed since the last complete snapshot → NothingToDo, zero
 * heavy calls. Figma exposes no per-node "changed" signal, so when the version moved every in-scope
 * frame is refetched — in batches, resumable (frames already stored for this version are skipped), and
 * on a rate limit the remaining frame ids go to reports/blocked-snapshot.json for the MCP route.
 */
export async function snapshot(client: FigmaRest, cfg: Config, opts: { force?: boolean; frames?: string[]; page?: string } = {}): Promise<{ version: string; fetched: number }> {
  const inv = readJson<Inventory>(P.inventory)
  const file = await client.fileShallow()
  const version = file.version
  const state = loadState()
  if (version !== inv.figmaVersion) {
    throw new Error(`inventory is for v${inv.figmaVersion} but Figma is at v${version} — run inventory first (\`pnpm figma all\` does).`)
  }
  if (!opts.force && !opts.frames && state.lastSnapshotVersion === version) {
    throw new NothingToDo(`Figma is still at v${version} — already snapshotted, no heavy calls made.`)
  }

  const pageIds = new Set(cfg.pages.filter((p) => !opts.page || p.name === opts.page || p.id === opts.page).map((p) => p.id))
  const want = inv.frames
    .filter((f) => pageIds.has(f.pageId) && f.kind !== 'other' && f.kind !== 'note')
    .filter((f) => !opts.frames || opts.frames.includes(f.id))
  const pending = want.filter((f) => opts.force || !existsSync(P.snapshotFile(version, f.id)))
  log(`snapshot: v${version} — ${want.length} frames in scope, ${pending.length} to fetch (batch ${cfg.batchSize})`)

  const comps = readJsonOr<Record<string, ComponentMeta>>(P.componentsFile(version), {})
  const byId = new Map(inv.frames.map((f) => [f.id, f]))
  let fetched = 0
  const batches = chunk(pending, cfg.batchSize)
  try {
    for (const [i, batch] of batches.entries()) {
      const t0 = Date.now()
      const res = await client.nodes(batch.map((f) => f.id))
      for (const f of batch) {
        const entry = res.nodes[f.id]
        if (!entry) continue
        const tree = normalize(entry.document)
        const snap: Snapshot & { pageId: string; sectionPath: string[] } = {
          schemaVersion: 1, frameId: f.id, name: f.name, figmaVersion: version, source: 'rest',
          takenAt: new Date().toISOString(), hash: hashTree(tree), tree, pageId: f.pageId, sectionPath: f.sectionPath,
        }
        writeJson(P.snapshotFile(version, f.id), snap)
        for (const [id, m] of Object.entries(entry.components ?? {})) {
          const setName = m.componentSetId ? entry.componentSets?.[m.componentSetId]?.name : undefined
          comps[id] = { id, key: m.key, name: m.name, ...(setName ? { setName } : {}) }
        }
        fetched++
      }
      writeJson(P.componentsFile(version), comps)
      log(`  batch ${i + 1}/${batches.length} (${batch.length} frames) ${((Date.now() - t0) / 1000).toFixed(1)}s`)
    }
  } catch (err) {
    if (err instanceof BlockedError) {
      const remaining = pending.filter((f) => !existsSync(P.snapshotFile(version, f.id))).map((f) => ({ id: f.id, name: f.name, pageId: f.pageId }))
      writeJson(P.blocked('snapshot'), { step: 'snapshot', figmaVersion: version, reason: err.reason, message: err.message, remaining, at: new Date().toISOString() })
      log(`snapshot: BLOCKED (${err.reason}) — ${remaining.length} frames left → ${P.blocked('snapshot')}`)
    }
    throw err
  }

  finalize(version, inv, byId.size, 'rest')
  return { version, fetched }
}

const SHELL = /^(Servd \/ )?(Side nav|Top bar|Mobile top bar|Tab bar|Waiter tab bar|Status Bar|Home Bar)|^🧰/i
const WRAPPER = /^(page|content|main|body|container|frame \d+|scroll|layout)$/i

/**
 * The named content blocks of a frame: its visible top-level children, looking one level inside a
 * page wrapper ("Page", "Content", …) and leaving out the app shell (nav, top bar, tab bar), which is
 * mapped once as its own screen.
 */
export function sectionNames(tree: Snapshot['tree']): string[] {
  const out: string[] = []
  for (const c of tree.c ?? []) {
    if (c.vis === false || SHELL.test(c.n)) continue
    if (WRAPPER.test(c.n) && c.c?.length) {
      for (const g of c.c) if (g.vis !== false && !SHELL.test(g.n)) out.push(g.n)
    } else out.push(c.n)
  }
  return out
}

/**
 * Mark a version complete: enrich the inventory from its snapshots and rotate state. Shared with the MCP
 * import route, which finishes a blocked snapshot by writing the remaining frames itself.
 */
export function finalize(version: string, inv: Inventory, _total: number, source: string): void {
  const dir = P.snapshotDir(version)
  const stored = new Set(readdirSync(dir).filter((f) => !f.startsWith('_')).map((f) => f.replace(/\.json$/, '')))
  for (const f of inv.frames) {
    const key = f.id.replace(/[:;]/g, '-')
    if (!stored.has(key)) continue
    const snap = readJson<Snapshot>(P.snapshotFile(version, f.id))
    f.hash = snap.hash
    f.sections = sectionNames(snap.tree)
    f.componentIds = snap.lite ? snap.lite.comps : componentIds(snap.tree)
    f.textCount = snap.lite ? snap.lite.texts.length : texts(snap.tree).length
    if (snap.lite) f.lite = true
    else delete f.lite
  }
  writeJson(P.inventory, inv)
  const state = loadState()
  if (state.lastSnapshotVersion !== version) {
    state.previousSnapshotVersion = state.lastSnapshotVersion
    state.lastSnapshotVersion = version
  }
  if (state.pendingRun === version) delete state.pendingRun
  state.history.push({ version, completedAt: new Date().toISOString(), frames: stored.size, source })
  writeJson(P.state, state)
  if (existsSync(P.blocked('snapshot'))) rmSync(P.blocked('snapshot'))
  log(`snapshot: v${version} complete — ${stored.size} frames stored`)
}
