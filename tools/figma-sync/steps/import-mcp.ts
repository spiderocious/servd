import { copyFileSync, createReadStream, existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Flags } from '../cli.ts'
import type { ComponentMeta, Config, Inventory, InventoryFrame, LiteSnapshot, NNode, Snapshot } from '../lib/contract.ts'
import { BlockedError } from '../lib/errors.ts'
import { FigmaRest } from '../lib/figma-rest.ts'
import { log, readJson, readJsonOr, writeJson } from '../lib/io.ts'
import { P } from '../lib/paths.ts'
import { SHARED_SOURCE, unpackText } from '../lib/shared.ts'
import { toFrame } from './inventory.ts'
import { finalize, loadState } from './snapshot.ts'

const EXPORT_JS = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'mcp', 'export.js'), 'utf8')

interface ExportEnvelope { kind: string; v: number; mode: 'inventory' | 'hashes' | 'frames' | 'sweep' | 'lite'; pageId: string; pageName: string; exportedAt: string; enc: string; data: string }

const exportKey = (e: ExportEnvelope): string => `${e.pageId}|${e.mode}|${e.exportedAt}`

function markImported(e: ExportEnvelope): void {
  const st = loadState()
  st.importedExports = [...(st.importedExports ?? []), exportKey(e)].slice(-2000)
  writeJson(P.state, st)
}
interface InventoryPayload { frames: Array<{ id: string; name: string; type: string; sectionPath: string[]; w: number; h: number }> }
interface HashesPayload { hashes: Record<string, string | null>; remaining: string[] }
interface FramesPayload {
  frames: Array<{ id: string; name: string; type: string; sectionPath: string[]; hash: string; tree?: NNode; lite?: LiteSnapshot }>
  components: Record<string, ComponentMeta>
  remaining: string[]
  next?: number | null
  total?: number
  tooBig?: Array<{ id: string; name: string; childIds: string[] }>
}

/** The Figma file version a run belongs to. Uses the cheap REST call (a different, roomier limit than the
 * heavy one); `--version=` overrides; otherwise the inventory's version. */
export async function currentVersion(cfg: Config, flags: Flags): Promise<string> {
  if (flags.version) return flags.version
  try {
    return (await FigmaRest.fromEnv(cfg.fileKey).fileShallow()).version
  } catch (err) {
    if (!(err instanceof BlockedError)) throw err
    // REST is throttled: the MCP route can't read Figma's version id, so a sync run gets its own id,
    // kept in state until that run completes (every import in the run lands in the same version).
    const st = loadState()
    if (!st.pendingRun) {
      st.pendingRun = `run-${new Date().toISOString().replace(/[-:]/g, '').slice(0, 13)}`
      writeJson(P.state, st)
    }
    log(`  (REST version check blocked: ${err.reason} — this sync run is ${st.pendingRun})`)
    return st.pendingRun
  }
}

/** `mcp-script` — print a ready-to-run use_figma script (shared core + exporter, constants filled). */
export async function mcpScript(cfg: Config, flags: Flags): Promise<void> {
  const mode = flags.mode ?? 'sweep'
  if (!['inventory', 'hashes', 'frames', 'sweep', 'lite'].includes(mode)) throw new Error('--mode must be inventory | hashes | frames | sweep | lite')
  const pageId = flags.pageId ?? cfg.pages.find((p) => p.name === flags.page)?.id
  if (!pageId) throw new Error('--page-id=<id> (or --page=<name>) is required')
  let ids = flags.frames ?? []
  if (!flags.frames && mode === 'frames') ids = pendingFrames(pageId)
  if (mode === 'sweep' || mode === 'lite') ids = []
  const code = `${SHARED_SOURCE}\n${EXPORT_JS}`
    .replace("'__MODE__'", JSON.stringify(mode))
    .replace("'__PAGE_ID__'", JSON.stringify(pageId))
    .replace('__FRAME_IDS__', JSON.stringify(ids))
    .replace('__TIME_BUDGET_MS__', String(flags.timeBudget ?? 45000))
    .replace('__RAW_BUDGET__', String(flags.rawBudget ?? 620000))
    .replace('__START__', String(flags.start ?? 0))
  const out = await minify(code)
  process.stdout.write(out)
  log(`mcp-script: mode=${mode} page=${pageId} ${mode === 'sweep' ? `start=${flags.start ?? 0}` : `frames=${ids.length || 'all'}`} — ${out.length} chars`)
}

/** Frames on a page that still need a tree for the current inventory version. */
export function pendingFrames(pageId: string): string[] {
  const inv = readJson<Inventory>(P.inventory)
  return inv.frames.filter((f) => f.pageId === pageId && f.kind !== 'other' && f.kind !== 'note' && !existsSync(P.snapshotFile(inv.figmaVersion, f.id))).map((f) => f.id)
}

/** Vite's Oxc minifier shrinks the plugin script ~40% — every char is pasted into a tool call. */
async function minify(code: string): Promise<string> {
  try {
    const { minify: oxc } = await import('vite')
    // Top-level await/return are legal in use_figma; wrap so the minifier parses them, then unwrap.
    const r = await oxc('export.js', `async function __m(){${code}\n}`, { compress: false, mangle: true })
    const body = r.code.trim()
    if (!body.startsWith('async function __m(){') || !body.endsWith('}')) return stripComments(code)
    return body.slice('async function __m(){'.length, -1)
  } catch {
    return stripComments(code)
  }
}

function stripComments(code: string): string {
  return code
    .split('\n')
    .filter((l) => !/^\s*\/\//.test(l))
    .map((l) => l.replace(/\s+$/, ''))
    .filter((l) => l.trim() !== '')
    .join('\n')
}

/** Accepts the raw return value, or a tool-result file as the harness saves it ([{type,text}]). */
function readEnvelope(file: string): ExportEnvelope {
  const raw = readFileSync(file, 'utf8').trim()
  const tryParse = (s: string): unknown => {
    try { return JSON.parse(s) } catch { return null }
  }
  let v = tryParse(raw)
  if (Array.isArray(v)) v = tryParse(String((v.find((x: { type?: string }) => x.type === 'text') as { text?: string } | undefined)?.text ?? ''))
  if (typeof v === 'string') v = tryParse(v)
  if (!v) {
    const i = raw.indexOf('{"kind":"figma-sync/mcp-export"')
    if (i >= 0) v = tryParse(raw.slice(i, raw.lastIndexOf('}') + 1))
  }
  const env = v as ExportEnvelope | null
  if (!env || env.kind !== 'figma-sync/mcp-export') throw new Error(`${file} is not a figma-sync MCP export`)
  return env
}

/**
 * Every export envelope in a Claude Code session transcript (~/.claude/projects/<dir>/<session>.jsonl).
 * use_figma results land there verbatim, so an agent never has to re-type a 60 KB payload into a file.
 * Streamed line by line — transcripts can be hundreds of MB.
 */
export async function envelopesFromTranscript(path: string): Promise<ExportEnvelope[]> {
  const out: ExportEnvelope[] = []
  const marker = '{"kind":"figma-sync/mcp-export"'
  const visit = (v: unknown): void => {
    if (typeof v === 'string') {
      if (v.startsWith(marker)) {
        try { out.push(JSON.parse(v) as ExportEnvelope) } catch { /* a truncated echo, not a result */ }
      }
      return
    }
    if (Array.isArray(v)) { v.forEach(visit); return }
    if (v && typeof v === 'object') Object.values(v as Record<string, unknown>).forEach(visit)
  }
  const rl = createInterface({ input: createReadStream(path, { encoding: 'utf8' }), crlfDelay: Infinity })
  for await (const line of rl) {
    if (!line.includes('figma-sync/mcp-export')) continue
    try { visit(JSON.parse(line)) } catch { /* partial line while the session is writing */ }
  }
  return out
}

/**
 * Session transcripts touched in the last 48 h. Several Claude Code sessions can be active at once, so
 * "the newest file" isn't enough — every recent one is scanned and exports are de-duplicated by
 * (page, mode, exportedAt).
 */
export function recentTranscripts(hours = 48): string[] {
  const root = join(homedir(), '.claude', 'projects')
  const since = Date.now() - hours * 3600_000
  const out: string[] = []
  for (const dir of readdirSync(root)) {
    const d = join(root, dir)
    if (!statSync(d).isDirectory()) continue
    for (const f of readdirSync(d)) {
      if (!f.endsWith('.jsonl')) continue
      const p = join(d, f)
      if (statSync(p).mtimeMs >= since) out.push(p)
    }
  }
  if (!out.length) throw new Error(`no session transcript under ${root} was written in the last ${hours} h`)
  return out
}

/** `import-mcp --file=<export>` | `--from-transcript[=<jsonl>]` — write MCP exports into the contract files (sprint 018 §8). */
export async function importMcp(cfg: Config, flags: Flags): Promise<void> {
  const version = await currentVersion(cfg, flags)
  let envs: ExportEnvelope[]
  if (flags.fromTranscript !== undefined) {
    const paths = flags.fromTranscript ? [flags.fromTranscript] : recentTranscripts()
    const seen = new Set(loadState().importedExports ?? [])
    envs = (await Promise.all(paths.map(envelopesFromTranscript))).flat().filter((e) => {
      const k = exportKey(e)
      if (seen.has(k)) return false
      seen.add(k) // the transcript can hold the same result more than once
      return true
    })
    log(`import-mcp: ${envs.length} new export(s) across ${paths.length} transcript(s)`)
  } else {
    const files = flags.file ? flags.file.split(',') : flags.rest
    if (!files.length) throw new Error('import-mcp needs --from-transcript or --file=<saved use_figma result>[,<more>]')
    envs = files.map(readEnvelope)
  }
  // Inventory first, then hashes, then frames — so a single run can take a page from nothing to done.
  const order = { inventory: 0, hashes: 1, frames: 2, sweep: 2, lite: 2 } as const
  envs.sort((a, b) => order[a.mode] - order[b.mode] || String(a.exportedAt).localeCompare(String(b.exportedAt)))
  for (const env of envs) {
    if (env.enc !== 'deflate64') throw new Error(`unsupported export encoding "${env.enc}" — re-export with the current mcp-script`)
    const payload: unknown = JSON.parse(unpackText(env.data))
    log(`import-mcp: ${env.mode} for "${env.pageName}" (${env.pageId}) → v${version}`)
    if (env.mode === 'inventory') importInventory(cfg, env, payload as InventoryPayload, version)
    else if (env.mode === 'hashes') importHashes(env, payload as HashesPayload, version)
    else importFrames(env, payload as FramesPayload, version)
    markImported(env)
  }
  completeIfReady(cfg, version)
}

function importInventory(cfg: Config, env: ExportEnvelope, p: InventoryPayload, version: string): void {
  const prev = readJsonOr<Inventory | null>(P.inventory, null)
  const unparsed: string[] = []
  const frames: InventoryFrame[] = p.frames.map((f) => {
    const fr = toFrame({ id: f.id, name: f.name, type: f.type, absoluteBoundingBox: { x: 0, y: 0, width: f.w, height: f.h } }, env.pageId, f.sectionPath, unparsed)
    const old = prev?.frames.find((o) => o.id === f.id)
    return { ...fr, source: 'mcp', ...(old?.hash ? { hash: old.hash, sections: old.sections, componentIds: old.componentIds, textCount: old.textCount } : {}) } as InventoryFrame
  })
  const others = (prev?.frames ?? []).filter((f) => f.pageId !== env.pageId)
  const all = [...others, ...frames]
  const pages = cfg.pages.map((pg) => ({ id: pg.id, name: pg.name, inScope: true, frameCount: all.filter((f) => f.pageId === pg.id).length }))
  const extra = (prev?.pages ?? []).filter((pg) => !pages.some((x) => x.id === pg.id))
  const inv: Inventory = {
    schemaVersion: 1, fileKey: cfg.fileKey, figmaVersion: version, lastModified: prev?.lastModified ?? '',
    generatedAt: new Date().toISOString(), source: 'mcp', pages: [...pages, ...extra], frames: all,
    unparsed: [...(prev?.unparsed ?? []).filter((u) => !p.frames.some((f) => u.startsWith(`${f.id} `))), ...unparsed],
  }
  writeJson(P.inventory, inv)
  log(`  inventory: ${frames.length} frames on "${env.pageName}" (${frames.filter((f) => f.kind === 'screen').length} screens)`)
}

/**
 * Hashes: a frame whose hash equals its last snapshot is unchanged — its snapshot is carried into this
 * version (no tree export needed). The rest are listed as the frames to export next.
 */
function importHashes(env: ExportEnvelope, p: HashesPayload, version: string): void {
  const inv = readJson<Inventory>(P.inventory)
  if (inv.figmaVersion !== version) {
    inv.figmaVersion = version
    writeJson(P.inventory, inv)
  }
  const last = loadState().lastSnapshotVersion
  const changed: string[] = []
  let carried = 0
  for (const [id, hash] of Object.entries(p.hashes)) {
    if (hash === null) continue
    const target = P.snapshotFile(version, id)
    if (existsSync(target)) continue
    const prev = last ? P.snapshotFile(last, id) : null
    if (prev && existsSync(prev) && readJson<Snapshot>(prev).hash === hash) {
      writeJson(target, { ...readJson<Snapshot>(prev), figmaVersion: version })
      carried++
    } else changed.push(id)
  }
  if (last && existsSync(P.componentsFile(last)) && !existsSync(P.componentsFile(version))) copyFileSync(P.componentsFile(last), P.componentsFile(version))
  writeJson(join(P.reports, `mcp-pending-${env.pageId.replace(/:/g, '-')}.json`), { version, pageId: env.pageId, changed, remainingToHash: p.remaining })
  log(`  hashes: ${Object.keys(p.hashes).length} checked — ${carried} unchanged (carried forward), ${changed.length} changed/new${p.remaining.length ? `, ${p.remaining.length} still to hash (run hashes again with --frames=${p.remaining.join(',')})` : ''}`)
  if (changed.length) log(`  export next: pnpm figma mcp-script --mode=frames --page-id=${env.pageId} --frames=${changed.join(',')}`)
}

function importFrames(env: ExportEnvelope, p: FramesPayload, version: string): void {
  const comps = readJsonOr<Record<string, ComponentMeta>>(P.componentsFile(version), {})
  Object.assign(comps, p.components)
  writeJson(P.componentsFile(version), comps)
  for (const f of p.frames) {
    const target = P.snapshotFile(version, f.id)
    // Never let a lite export overwrite a full tree already stored for this version.
    if (f.lite && existsSync(target) && !readJson<Snapshot>(target).lite) continue
    const tree: NNode = f.tree ?? { t: f.lite?.t ?? f.type, n: f.name, ...(f.lite?.w !== undefined ? { w: f.lite.w, h: f.lite.h ?? 0 } : {}), c: (f.lite?.sections ?? []).map((sct) => ({ ...sct })) }
    const snap: Snapshot & { pageId: string; sectionPath: string[] } = {
      schemaVersion: 1, frameId: f.id, name: f.name, figmaVersion: version, source: 'mcp',
      takenAt: new Date().toISOString(), hash: f.hash, tree, ...(f.lite ? { lite: f.lite } : {}), pageId: env.pageId, sectionPath: f.sectionPath,
    }
    writeJson(target, snap)
  }
  const tail = p.next !== undefined
    ? p.next === null ? ' — page done' : ` — continue with: pnpm figma mcp-script --page-id=${env.pageId} --start=${p.next}  (${p.next}/${p.total ?? '?'})`
    : p.remaining.length ? ` — ${p.remaining.length} remaining (run mcp-script again; it picks up what's missing)` : ''
  log(`  frames: ${p.frames.length} stored${tail}`)
  for (const t of p.tooBig ?? []) log(`  ! frame ${t.id} "${t.name}" is too big for one use_figma return — export with --frames=${t.id} on its own or report it`)
}

/** When every in-scope frame has a tree for this version, mark the version complete. */
function completeIfReady(cfg: Config, version: string): void {
  const inv = readJson<Inventory>(P.inventory)
  if (inv.figmaVersion !== version) return
  const inScope = new Set(cfg.pages.map((p) => p.id))
  const need = inv.frames.filter((f) => inScope.has(f.pageId) && f.kind !== 'other' && f.kind !== 'note')
  const missing = need.filter((f) => !existsSync(P.snapshotFile(version, f.id)))
  if (missing.length) {
    const byPage = new Map<string, number>()
    for (const f of missing) byPage.set(f.pageId, (byPage.get(f.pageId) ?? 0) + 1)
    log(`  v${version}: ${need.length - missing.length}/${need.length} frames have trees; missing per page: ${[...byPage].map(([k, v]) => `${k}=${v}`).join(' ')}`)
    return
  }
  const dir = P.snapshotDir(version)
  const stored = existsSync(dir) ? readdirSync(dir).filter((f) => !f.startsWith('_')).length : 0
  finalize(version, inv, stored, 'mcp')
}
