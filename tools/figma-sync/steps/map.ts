import { existsSync, readdirSync, statSync } from 'node:fs'
import { basename, dirname, join, relative } from 'node:path'
import type { ComponentMeta, Config, Inventory, Manifest, ManifestScreen, MappingRules } from '../lib/contract.ts'
import { onPage } from '../lib/contract.ts'
import { log, readJson, readJsonOr, writeJson } from '../lib/io.ts'
import { matchName, slug } from '../lib/parse-name.ts'
import { P, WEB_ROOT } from '../lib/paths.ts'
import { loadState } from './snapshot.ts'

const GENERIC = /^(frame|group|rectangle|vector|ellipse|line|container|content|body|wrapper|stack|row|column|auto ?layout|instance|image|mask|bg|background|spacer|divider|section|\d+)\b/i

/**
 * `map` — build manifest.json from mapping-rules.json + the inventory (sprint 018 §4.2). Deterministic:
 * the rules are the human decision, this step applies them to whatever frames exist today, so a new
 * frame that matches an existing rule is mapped automatically and one that matches nothing is listed.
 */
export function map(cfg: Config, opts: { dryRun?: boolean } = {}): Manifest {
  const rules = readJson<MappingRules>(P.rules)
  const inv = readJson<Inventory>(P.inventory)
  const pageName = new Map(inv.pages.map((p) => [p.id, p.name]))
  const screenPages = new Set(cfg.pages.filter((p) => p.role === 'screens' || p.role === 'email').map((p) => p.id))
  const ignore = rules.ignoreFrames.map((r) => new RegExp(r))
  const compiled = rules.screens.map((r) => ({ rule: r, res: r.match.map((m) => new RegExp(m)) }))

  const screens = new Map<string, ManifestScreen>()
  for (const { rule } of compiled) {
    screens.set(rule.key, {
      key: rule.key, app: rule.app, file: rule.file, ...(rule.route ? { route: rule.route } : {}),
      status: existsSync(resolveFile(rule.file)) ? 'mapped' : 'missing-file',
      frames: [], parts: [], reproduce: rule.reproduce ?? {}, ...(rule.notes ? { notes: rule.notes } : {}),
    })
  }
  const framesWithoutCode: Manifest['unmatched']['framesWithoutCode'] = []
  const sectionsByKey = new Map<string, Set<string>>()

  for (const f of inv.frames) {
    if (!screenPages.has(f.pageId) || (f.kind !== 'screen' && f.kind !== 'fragment')) continue
    const mn = matchName(f.name)
    if (ignore.some((re) => re.test(mn))) continue
    const page = pageName.get(f.pageId) ?? f.pageId
    const hit = compiled.find(({ rule, res }) => onPage(rule.page, page) && res.some((re) => re.test(mn)))
    if (!hit) {
      framesWithoutCode.push({ id: f.id, name: f.name, page })
      continue
    }
    const s = screens.get(hit.rule.key)
    if (!s) continue
    const o = rules.frameOverrides?.[f.id]
    s.frames.push({ id: f.id, name: f.name, state: o?.state ?? (slug(f.parsed.state.join(' ')) || 'default'), breakpoint: o?.breakpoint ?? f.parsed.breakpoint, theme: o?.theme ?? f.parsed.theme })
    const set = sectionsByKey.get(s.key) ?? new Set<string>()
    for (const sec of f.sections ?? []) set.add(sec)
    sectionsByKey.set(s.key, set)
  }

  // Section-level mapping: each named top-level section of a screen's frames → the parts/widgets file
  // whose name shares the most words with it. Unmatched sections are kept (file: null) — they're the
  // candidates a human or /figma-apply decides on.
  for (const s of screens.values()) {
    const files = s.app === 'email' ? [] : candidateFiles(resolveFile(s.file))
    const seen = new Set<string>()
    const pinned = Object.entries(compiled.find((c) => c.rule.key === s.key)?.rule.parts ?? {}).map(([re, file]) => ({ re: new RegExp(re, 'i'), file }))
    for (const name of sectionsByKey.get(s.key) ?? []) {
      if (GENERIC.test(name) || name.length < 3 || seen.has(name.toLowerCase()) || isSentence(name)) continue
      seen.add(name.toLowerCase())
      const pin = pinned.find((p) => p.re.test(name))
      s.parts.push({ figmaName: name, file: pin ? pin.file : bestFile(name, files) })
    }
    s.parts.sort((a, b) => a.figmaName.localeCompare(b.figmaName))
    s.frames.sort((a, b) => (a.theme === b.theme ? 0 : a.theme === 'light' ? -1 : 1) || bpOrder(a.breakpoint) - bpOrder(b.breakpoint) || a.state.localeCompare(b.state))
  }

  // Component-level mapping (by component id/key, never by layer).
  const version = loadState().lastSnapshotVersion ?? inv.figmaVersion
  const comps = readJsonOr<Record<string, ComponentMeta>>(P.componentsFile(version), {})
  const uses = new Map<string, number>()
  for (const f of inv.frames) for (const id of f.componentIds ?? []) uses.set(id, (uses.get(id) ?? 0) + 1)
  const compRules = rules.components.map((r) => ({ re: new RegExp(r.match, 'i'), ui: r.ui }))
  const components: Manifest['components'] = Object.values(comps).map((c) => {
    const label = (c.setName ?? c.name).replace(/^Servd \/ /, '')
    const ui = compRules.find((r) => r.re.test(label))?.ui ?? null
    return { figmaId: c.id, figmaKey: c.key, figmaName: c.setName ? `${c.setName} / ${c.name}` : c.name, ui, uses: uses.get(c.id) ?? 0, status: ui ? ('mapped' as const) : ('unmapped' as const) }
  }).sort((a, b) => b.uses - a.uses || a.figmaName.localeCompare(b.figmaName))

  // Code that no rule claims and that isn't declared design-less.
  const claimed = new Set(rules.screens.map((r) => r.file))
  const noDesign = rules.noDesign.map((n) => globToRe(n.file))
  const codeWithoutFrames = listScreenFiles().filter((f) => !claimed.has(f) && !noDesign.some((re) => re.test(f)))
  for (const s of screens.values()) if (s.frames.length === 0 && s.status === 'mapped') s.status = 'no-design'

  const all = [...screens.values()]
  const manifest: Manifest = {
    schemaVersion: 1, fileKey: cfg.fileKey, figmaVersion: inv.figmaVersion, generatedAt: new Date().toISOString(),
    screens: all,
    components,
    unmatched: { framesWithoutCode, codeWithoutFrames },
    stats: {
      screens: all.length,
      mappedScreens: all.filter((s) => s.status === 'mapped').length,
      mappedFrames: all.reduce((n, s) => n + s.frames.length, 0),
      framesWithoutCode: framesWithoutCode.length,
      codeWithoutFrames: codeWithoutFrames.length,
      sections: all.reduce((n, s) => n + s.parts.length, 0),
      sectionsMappedToFiles: all.reduce((n, s) => n + s.parts.filter((p) => p.file).length, 0),
      components: components.length,
      componentsMapped: components.filter((c) => c.ui).length,
      missingFiles: all.filter((s) => s.status === 'missing-file').length,
    },
  }
  if (!opts.dryRun) writeJson(P.manifest, manifest)
  log(`map: ${manifest.stats['mappedScreens']}/${all.length} screens, ${manifest.stats['mappedFrames']} frames mapped, ${framesWithoutCode.length} frames without code, ${codeWithoutFrames.length} code screens without frames, ${manifest.stats['sectionsMappedToFiles']}/${manifest.stats['sections']} sections → files, ${manifest.stats['componentsMapped']}/${components.length} components → @servd/ui${opts.dryRun ? ' (dry run)' : ` → ${P.manifest}`}`)
  return manifest
}

/** Rule files are relative to web/ (backend paths start with ../backend). */
export function resolveFile(file: string): string {
  return join(WEB_ROOT, file)
}

/** A loose text layer at the top of a frame, not a named block ("Click any cell to edit. …"). */
function isSentence(name: string): boolean {
  return name.split(/\s+/).length > 6 || /[.!?]$/.test(name) || /,$/.test(name)
}

function bpOrder(bp: string): number {
  return bp === 'desktop' ? 0 : bp === 'tablet' ? 1 : 2
}

function candidateFiles(screenFile: string): string[] {
  const dir = dirname(screenFile)
  if (!existsSync(dir)) return []
  const out: string[] = []
  const walk = (d: string): void => {
    for (const e of readdirSync(d)) {
      const p = join(d, e)
      if (statSync(p).isDirectory()) { if (!/^(api|types|helpers|test|__tests__)$/.test(e)) walk(p); continue }
      if (/\.tsx$/.test(e) && !/\.(test|story)\.tsx$/.test(e) && p !== screenFile) out.push(p)
    }
  }
  walk(dir)
  return out
}

const STOP = new Set(['the', 'and', 'of', 'a', 'to', 'for', 'with', 'tsx', 'part', 'widget', 'screen'])
function words(s: string): string[] {
  return slug(s).split('-').filter((w) => w && !STOP.has(w)).map((w) => w.replace(/s$/, ''))
}

function bestFile(section: string, files: string[]): string | null {
  const want = words(section)
  if (!want.length) return null
  let best: { file: string; score: number } | null = null
  for (const f of files) {
    const have = new Set(words(basename(f)))
    const hit = want.filter((w) => have.has(w)).length
    const score = hit / Math.max(want.length, have.size)
    if (hit > 0 && score >= 0.5 && (!best || score > best.score)) best = { file: f, score }
  }
  return best ? relative(WEB_ROOT, best.file) : null
}

function listScreenFiles(): string[] {
  const out: string[] = []
  const apps = join(WEB_ROOT, 'apps')
  const walk = (d: string): void => {
    for (const e of readdirSync(d)) {
      if (e === 'node_modules' || e === 'dist') continue
      const p = join(d, e)
      if (statSync(p).isDirectory()) walk(p)
      else if (e.endsWith('-screen.tsx')) out.push(relative(WEB_ROOT, p))
    }
  }
  for (const app of readdirSync(apps)) if (app !== 'ui-preview') walk(join(apps, app, 'src'))
  return out.sort()
}

function globToRe(glob: string): RegExp {
  const re = glob.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*/g, '§').replace(/\*/g, '[^/]*').replace(/§/g, '.*')
  return new RegExp(`^${re}$`)
}
