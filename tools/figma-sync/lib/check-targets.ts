import type { Flags } from '../cli.ts'
import type { Config, Manifest, ManifestScreen, Reproduce, Snapshot } from './contract.ts'
import { readJson } from './io.ts'
import { P } from './paths.ts'
import { loadState } from '../steps/snapshot.ts'
import { existsSync } from 'node:fs'

export interface CheckTarget {
  screen: ManifestScreen
  frame: ManifestScreen['frames'][number]
  recipe: Reproduce
  snapshot: Snapshot
}

/** Frames the design-vs-code checks can open: mapped, reproducible, filtered by --app/--screens/--breakpoints/--themes. */
export function checkTargets(cfg: Config, flags: Flags): { targets: CheckTarget[]; manual: Array<{ key: string; frame: string; why: string }> } {
  const manifest = readJson<Manifest>(P.manifest)
  const version = loadState().lastSnapshotVersion
  const bps = new Set(flags.breakpoints ?? ['desktop', 'mobile'])
  const themes = new Set(flags.themes ?? ['light'])
  const targets: CheckTarget[] = []
  const manual: Array<{ key: string; frame: string; why: string }> = []
  for (const s of manifest.screens) {
    if (s.status !== 'mapped' || !cfg.apps[s.app]) continue
    if (flags.app && s.app !== flags.app) continue
    if (flags.screens && !flags.screens.includes(s.key)) continue
    for (const f of s.frames) {
      if (!bps.has(f.breakpoint) || !themes.has(f.theme)) continue
      if (flags.frames && !flags.frames.includes(f.id)) continue
      const recipe = s.reproduce[f.state] ?? s.reproduce['*']
      if (!recipe || recipe.manual || !recipe.path) {
        manual.push({ key: s.key, frame: f.name, why: recipe?.manual ?? 'no reproduce recipe' })
        continue
      }
      const file = version ? P.snapshotFile(version, f.id) : ''
      if (!file || !existsSync(file)) continue
      targets.push({ screen: s, frame: f, recipe, snapshot: readJson<Snapshot>(file) })
    }
  }
  const limited = flags.limit ? targets.slice(0, flags.limit) : targets
  return { targets: limited, manual }
}

export function frameSize(t: CheckTarget): { w: number; h: number } {
  return { w: Math.round(t.snapshot.tree.w ?? (t.frame.breakpoint === 'mobile' ? 390 : t.frame.breakpoint === 'tablet' ? 834 : 1440)), h: Math.round(t.snapshot.tree.h ?? 900) }
}

/** Open a target in a page: viewport = the frame's size, theme from the frame, then the recipe's steps. */
export async function openTarget(page: import('@playwright/test').Page, baseUrl: string, t: CheckTarget): Promise<void> {
  const { w, h } = frameSize(t)
  await page.setViewportSize({ width: w, height: Math.min(Math.max(h, 600), 1600) })
  await page.addInitScript((theme: string) => { try { localStorage.setItem('servd.theme', theme) } catch { /* storage blocked */ } }, t.frame.theme)
  await page.goto(`${baseUrl}${t.recipe.path ?? '/'}`, { waitUntil: 'networkidle', timeout: 45_000 })
  for (const step of t.recipe.steps ?? []) {
    if (step.click) await page.getByText(step.click, { exact: false }).first().click({ timeout: 8_000 })
    if (step.fill) await page.getByLabel(step.fill[0]).fill(step.fill[1])
    if (step.wait) await page.waitForTimeout(step.wait)
  }
  await page.waitForTimeout(900) // mock latency + skeletons settling
}
