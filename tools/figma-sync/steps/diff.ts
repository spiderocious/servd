import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import type { Flags } from '../cli.ts'
import type { Config, FrameChange, Impact, Inventory, LedgerItem, Manifest, MappingRules, Snapshot } from '../lib/contract.ts'
import { onPage } from '../lib/contract.ts'
import { diffTrees, guessImpact } from '../lib/diff.ts'
import { NothingToDo } from '../lib/errors.ts'
import { FigmaRest, type FigmaVersion } from '../lib/figma-rest.ts'
import { log, readJson, readJsonOr, today, writeJson, writeText } from '../lib/io.ts'
import { matchName } from '../lib/parse-name.ts'
import { P } from '../lib/paths.ts'
import { loadState } from './snapshot.ts'

type Snap = Snapshot & { pageId?: string; sectionPath?: string[] }

/**
 * `diff` — compare the two most recent complete snapshots (sprint 018 §6). Writes
 * reports/<date>-diff.md + .json and appends `open` items to reports/ledger.json.
 */
export async function diff(cfg: Config, flags: Flags): Promise<{ changes: FrameChange[] }> {
  const state = loadState()
  const after = flags.version ?? state.lastSnapshotVersion
  const before = flags.since ?? state.previousSnapshotVersion
  if (!after || !before) throw new NothingToDo('only one snapshot so far — this is the baseline; the next changed version will produce a diff.')
  if (after === before) throw new NothingToDo('the last two snapshots are the same version.')

  const manifest = readJsonOr<Manifest | null>(P.manifest, null)
  const rules = readJsonOr<MappingRules | null>(P.rules, null)
  const inv = readJson<Inventory>(P.inventory)
  const pageName = new Map(inv.pages.map((p) => [p.id, p.name]))
  const frameToScreen = new Map<string, { key: string; file: string }>()
  for (const s of manifest?.screens ?? []) for (const f of s.frames) frameToScreen.set(f.id, { key: s.key, file: s.file })

  const a = loadDir(before)
  const b = loadDir(after)
  const changes: FrameChange[] = []
  const removedByName = new Map<string, Snap>()
  for (const [id, sa] of a) if (!b.has(id)) removedByName.set(`${sa.pageId}|${sa.name}`, sa)

  for (const [id, sb] of b) {
    const sa = a.get(id)
    const screen = frameToScreen.get(id) ?? screenForName(rules, pageName.get(sb.pageId ?? '') ?? '', sb.name)
    const base = { frameId: id, frameName: sb.name, page: pageName.get(sb.pageId ?? '') ?? sb.pageId ?? '', screenKey: screen?.key ?? null, files: screen ? [screen.file] : [] }
    if (!sa) {
      const rebuilt = removedByName.get(`${sb.pageId}|${sb.name}`)
      if (rebuilt) {
        removedByName.delete(`${sb.pageId}|${sb.name}`)
        const ch = compare(rebuilt, sb)
        changes.push({ ...base, status: 'rebuilt', rebuiltFrom: rebuilt.frameId, impact: ch.length ? guessImpact(ch) : 'ui-only', ...cap(ch) })
      } else {
        changes.push({ ...base, status: 'new', impact: screen ? 'new-state' : 'new-screen', changes: [] })
      }
      continue
    }
    if (sa.hash === sb.hash) continue
    const ch = compare(sa, sb)
    changes.push({ ...base, status: 'changed', impact: guessImpact(ch), ...cap(ch) })
  }
  for (const sa of removedByName.values()) {
    const screen = frameToScreen.get(sa.frameId)
    changes.push({ frameId: sa.frameId, frameName: sa.name, page: pageName.get(sa.pageId ?? '') ?? '', screenKey: screen?.key ?? null, files: screen ? [screen.file] : [], status: 'removed', impact: 'removed', changes: [] })
  }

  const versions = await versionsBetween(cfg, before, after)
  const stamp = today()
  const report = { schemaVersion: 1, fileKey: cfg.fileKey, from: before, to: after, generatedAt: new Date().toISOString(), versions, changes }
  writeJson(join(P.reports, `${stamp}-diff.json`), report)
  writeText(join(P.reports, `${stamp}-diff.md`), renderMarkdown(report))
  appendLedger(changes, after, `${stamp}-diff.md`)
  log(`diff: v${before} → v${after}: ${changes.length} frame(s) — ${count(changes, 'changed')} changed, ${count(changes, 'new')} new, ${count(changes, 'removed')} removed, ${count(changes, 'rebuilt')} rebuilt → reports/${stamp}-diff.md`)
  return { changes }
}

function compare(sa: Snap, sb: Snap): FrameChange['changes'] {
  // Either side lite → compare what both have: texts (as a multiset), top-level sections, components.
  if (sa.lite || sb.lite) return liteCompare(sa, sb)
  return diffTrees({ before: sa.tree, after: sb.tree, beforeSource: sa.source, afterSource: sb.source })
}

export function liteCompare(sa: Snap, sb: Snap): FrameChange['changes'] {
  const out: FrameChange['changes'] = []
  const ta = textsOf(sa)
  const tb = textsOf(sb)
  const bag = (xs: string[]): Map<string, number> => xs.reduce((m, x) => m.set(x, (m.get(x) ?? 0) + 1), new Map<string, number>())
  const ba = bag(ta)
  const bb = bag(tb)
  const added: string[] = []
  const removed: string[] = []
  for (const [t, n] of bb) for (let i = (ba.get(t) ?? 0); i < n; i++) added.push(t)
  for (const [t, n] of ba) for (let i = (bb.get(t) ?? 0); i < n; i++) removed.push(t)
  // Pair removals with additions in reading order, so an edited label reads as before → after.
  const pairs = Math.min(added.length, removed.length)
  for (let i = 0; i < pairs; i++) out.push({ kind: 'text', path: sb.name, before: removed[i] ?? '', after: added[i] ?? '' })
  for (const t of added.slice(pairs)) out.push({ kind: 'text', path: sb.name, after: t })
  for (const t of removed.slice(pairs)) out.push({ kind: 'text', path: sa.name, before: t })
  const sec = (s: Snap): string[] => (s.tree.c ?? []).map((c) => `${c.n} (${c.w ?? '?'}×${c.h ?? '?'})`)
  const sA = new Set(sec(sa))
  const sB = new Set(sec(sb))
  for (const x of sB) if (!sA.has(x)) out.push({ kind: 'added', path: `${sb.name}/${x}` })
  for (const x of sA) if (!sB.has(x)) out.push({ kind: 'removed', path: `${sa.name}/${x}` })
  if (!out.length) out.push({ kind: 'other', path: sb.name, after: 'styling/layout changed (field-level detail arrives with the next full snapshot of this frame)' })
  return out
}

function textsOf(s: Snap): string[] {
  if (s.lite) return s.lite.texts
  const out: string[] = []
  const walk = (n: Snap['tree']): void => {
    if (n.vis === false) return
    if (n.text?.trim()) out.push(n.text.trim())
    for (const o of n.ov ?? []) if (o.vis !== false && o.text?.trim()) out.push(o.text.trim())
    for (const c of n.c ?? []) walk(c)
  }
  walk(s.tree)
  return out
}

const MAX_CHANGES = 40
function cap(ch: FrameChange['changes']): Pick<FrameChange, 'changes' | 'truncated'> {
  return ch.length > MAX_CHANGES ? { changes: ch.slice(0, MAX_CHANGES), truncated: ch.length - MAX_CHANGES } : { changes: ch }
}

function loadDir(version: string): Map<string, Snap> {
  const dir = P.snapshotDir(version)
  const out = new Map<string, Snap>()
  if (!existsSync(dir)) return out
  for (const f of readdirSync(dir)) {
    if (f.startsWith('_') || !f.endsWith('.json')) continue
    const s = readJson<Snap>(join(dir, f))
    out.set(s.frameId, s)
  }
  return out
}

function screenForName(rules: MappingRules | null, page: string, name: string): { key: string; file: string } | undefined {
  const mn = matchName(name)
  const r = rules?.screens.find((x) => onPage(x.page, page) && x.match.some((m) => new RegExp(m).test(mn)))
  return r ? { key: r.key, file: r.file } : undefined
}

async function versionsBetween(cfg: Config, from: string, to: string): Promise<Array<{ id: string; at: string; by: string; label: string | null }>> {
  try {
    const { versions } = await FigmaRest.fromEnv(cfg.fileKey, { attempts: 1 }).versions()
    const out: Array<{ id: string; at: string; by: string; label: string | null }> = []
    let inRange = false
    for (const v of versions as FigmaVersion[]) {
      if (v.id === to) inRange = true
      if (v.id === from) break
      if (inRange) out.push({ id: v.id, at: v.created_at, by: v.user?.handle ?? '?', label: v.label })
    }
    return out
  } catch {
    return [] // who/when is a nice-to-have; never fail a diff over it
  }
}

function count(c: FrameChange[], s: FrameChange['status']): number {
  return c.filter((x) => x.status === s).length
}

function appendLedger(changes: FrameChange[], version: string, report: string): void {
  const ledger = readJsonOr<LedgerItem[]>(P.ledger, [])
  const have = new Set(ledger.map((l) => l.id))
  for (const c of changes) {
    const id = `${version}:${c.frameId}`
    if (have.has(id)) continue
    ledger.push({ id, figmaVersion: version, reportedIn: report, frameId: c.frameId, frameName: c.frameName, screenKey: c.screenKey, impact: c.impact, summary: summarise(c), status: 'open' })
  }
  writeJson(P.ledger, ledger)
}

function summarise(c: FrameChange): string {
  if (c.status !== 'changed' && c.status !== 'rebuilt') return `${c.status} frame`
  const kinds = [...new Set(c.changes.map((x) => x.kind))]
  return `${c.changes.length + (c.truncated ?? 0)} change(s): ${kinds.join(', ')}`
}

const IMPACT_LABEL: Record<Impact, string> = {
  'ui-only': 'UI only', 'ui+copy': 'UI + copy', 'needs-backend?': 'may need backend', 'new-screen': 'new screen (no code yet)', 'new-state': 'new state of a mapped screen', removed: 'removed from Figma',
}

function renderMarkdown(r: { from: string; to: string; generatedAt: string; versions: Array<{ at: string; by: string; label: string | null }>; changes: FrameChange[] }): string {
  const lines: string[] = [`# Figma changes — ${r.generatedAt.slice(0, 10)}`, '', `File version ${r.from} → ${r.to}.`, '']
  if (r.versions.length) {
    lines.push('**Edits in range:** ' + r.versions.map((v) => `${v.at.slice(0, 16).replace('T', ' ')} by ${v.by}${v.label ? ` ("${v.label}")` : ''}`).join(' · '), '')
  }
  if (!r.changes.length) { lines.push('No design changes.'); return `${lines.join('\n')}\n` }
  const byScreen = new Map<string, FrameChange[]>()
  for (const c of r.changes) {
    const k = c.screenKey ?? `(unmapped) ${c.page}`
    byScreen.set(k, [...(byScreen.get(k) ?? []), c])
  }
  for (const [screen, list] of [...byScreen].sort((x, y) => x[0].localeCompare(y[0]))) {
    lines.push(`## ${screen}`, '')
    if (list[0]?.files.length) lines.push(`Code: \`${list[0].files.join('`, `')}\``, '')
    for (const c of list) {
      lines.push(`### ${c.frameName} — ${c.status} · ${IMPACT_LABEL[c.impact]}`, `Figma node \`${c.frameId}\`${c.rebuiltFrom ? ` (rebuilt from \`${c.rebuiltFrom}\`)` : ''}`, '')
      for (const x of c.changes) lines.push(`- **${x.kind}** \`${x.path}\`${x.before !== undefined ? ` — was \`${trim(x.before)}\`` : ''}${x.after !== undefined ? ` → \`${trim(x.after)}\`` : ''}`)
      if (c.truncated) lines.push(`- … and ${c.truncated} more`)
      lines.push('')
    }
  }
  return `${lines.join('\n')}\n`
}

function trim(s: string): string {
  return s.length > 120 ? `${s.slice(0, 117)}…` : s
}
