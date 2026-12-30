import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import pixelmatch from 'pixelmatch'
import { PNG } from 'pngjs'
import type { Flags } from '../cli.ts'
import { launchBrowser, startApp } from '../lib/app-runner.ts'
import { checkTargets, frameSize, openTarget, type CheckTarget } from '../lib/check-targets.ts'
import type { Config } from '../lib/contract.ts'
import { BlockedError, EXIT } from '../lib/errors.ts'
import type { FigmaRest } from '../lib/figma-rest.ts'
import { log, today, writeJson, writeText, readJsonOr } from '../lib/io.ts'
import { P } from '../lib/paths.ts'

/** Design renders live here (from REST /images, or dropped in by the MCP route via get_screenshot). */
export const DESIGN_DIR = join(P.reports, 'visual-design')
const designPng = (frameId: string): string => join(DESIGN_DIR, `${frameId.replace(/[:;]/g, '-')}.png`)

interface VisualResult { key: string; frameId: string; frame: string; path: string; mismatch: number; dir: string; error?: string }

/**
 * `visual-check` — heavy design-vs-code check (sprint 018 §7.2). Figma render vs a Playwright screenshot
 * of the same route/state/width; pixelmatch → a mismatch ratio + diff image per frame, ranked worst first.
 * Mock data differs from design data, so the score RANKS screens to look at; text-check is the precise one.
 */
export async function visualCheck(cfg: Config, flags: Flags, rest: () => FigmaRest): Promise<number> {
  const { targets } = checkTargets(cfg, { ...flags, ...(flags.limit ? {} : { limit: 20 }) })
  if (!targets.length) { log('visual-check: nothing reproducible to check'); return EXIT.nothing }
  mkdirSync(DESIGN_DIR, { recursive: true })

  const need = targets.filter((t) => !existsSync(designPng(t.frame.id)))
  if (need.length) {
    try {
      const client = rest()
      for (let i = 0; i < need.length; i += 10) {
        const batch = need.slice(i, i + 10)
        const { images } = await client.images(batch.map((t) => t.frame.id))
        for (const t of batch) {
          const url = images[t.frame.id]
          if (url) writeFileSync(designPng(t.frame.id), await client.download(url))
        }
      }
    } catch (err) {
      if (!(err instanceof BlockedError)) throw err
      const missing = targets.filter((t) => !existsSync(designPng(t.frame.id)))
      writeJson(P.blocked('visual-check'), {
        step: 'visual-check', reason: err.reason, message: err.message, at: new Date().toISOString(),
        designDir: DESIGN_DIR,
        remaining: missing.map((t) => ({ id: t.frame.id, name: t.frame.name, file: designPng(t.frame.id), size: frameSize(t) })),
      })
      log(`visual-check: Figma renders BLOCKED (${err.reason}) — ${missing.length} needed → ${P.blocked('visual-check')}`)
      throw err
    }
  }

  const stamp = today()
  const outDir = join(P.reports, `${stamp}-visual`)
  mkdirSync(outDir, { recursive: true })
  const results: VisualResult[] = []
  const browser = await launchBrowser()
  try {
    for (const app of [...new Set(targets.map((t) => t.screen.app))]) {
      const appCfg = cfg.apps[app]
      if (!appCfg) continue
      const running = await startApp(app, appCfg.dir)
      try {
        for (const t of targets.filter((x) => x.screen.app === app)) results.push(await compareOne(browser, running.url, t, outDir))
      } finally {
        await running.stop()
      }
    }
  } finally {
    await browser.close()
  }
  // Same-day runs (e.g. one app, then another) accumulate: earlier rows stay unless this run re-checked that frame.
  const fresh = new Set(results.map((r) => r.frameId))
  const earlier = readJsonOr<{ results?: VisualResult[] }>(join(P.reports, `${stamp}-visual.json`), {}).results ?? []
  results.push(...earlier.filter((r) => !fresh.has(r.frameId)))
  results.sort((a, b) => b.mismatch - a.mismatch)
  writeJson(join(P.reports, `${stamp}-visual.json`), { generatedAt: new Date().toISOString(), results })
  writeText(join(P.reports, `${stamp}-visual.md`), [
    `# Visual check — ${stamp}`, '', 'Figma render vs app screenshot (mock data, so expect some noise). Worst first. Each row has design.png / app.png / diff.png in its folder.', '',
    '| Screen | Frame | Mismatch | Images |', '|---|---|---|---|',
    ...results.map((r) => `| ${r.key} | ${r.frame} | ${r.error ? `error: ${r.error}` : `${(r.mismatch * 100).toFixed(1)}%`} | \`${r.dir}\` |`), '',
  ].join('\n'))
  log(`visual-check: ${results.length} frame(s) compared → reports/${stamp}-visual.md`)
  return EXIT.ok
}

async function compareOne(browser: import('@playwright/test').Browser, baseUrl: string, t: CheckTarget, outDir: string): Promise<VisualResult> {
  const dir = join(outDir, `${t.screen.key}__${t.frame.id.replace(/[:;]/g, '-')}`)
  mkdirSync(dir, { recursive: true })
  const base = { key: t.screen.key, frameId: t.frame.id, frame: t.frame.name, path: t.recipe.path ?? '', dir }
  const page = await browser.newPage()
  try {
    await openTarget(page, baseUrl, t)
    const appBuf = await page.screenshot({ fullPage: true })
    const { w } = frameSize(t)
    const design = fitWidth(PNG.sync.read(readFileSync(designPng(t.frame.id))), w)
    const app = fitWidth(PNG.sync.read(appBuf), w)
    const h = Math.max(design.height, app.height)
    const a = pad(design, w, h)
    const b = pad(app, w, h)
    const diff = new PNG({ width: w, height: h })
    const bad = pixelmatch(a.data, b.data, diff.data, w, h, { threshold: 0.12 })
    writeFileSync(join(dir, 'design.png'), PNG.sync.write(a))
    writeFileSync(join(dir, 'app.png'), PNG.sync.write(b))
    writeFileSync(join(dir, 'diff.png'), PNG.sync.write(diff))
    return { ...base, mismatch: bad / (w * h) }
  } catch (err) {
    return { ...base, mismatch: 1, error: err instanceof Error ? err.message.split('\n')[0] ?? 'error' : String(err) }
  } finally {
    await page.close()
  }
}

/** Nearest-neighbour scale to a target width (Figma renders may be capped/scaled). */
function fitWidth(img: PNG, width: number): PNG {
  if (img.width === width) return img
  const scale = width / img.width
  const height = Math.max(1, Math.round(img.height * scale))
  const out = new PNG({ width, height })
  for (let y = 0; y < height; y++) {
    const sy = Math.min(img.height - 1, Math.floor(y / scale))
    for (let x = 0; x < width; x++) {
      const sx = Math.min(img.width - 1, Math.floor(x / scale))
      const si = (sy * img.width + sx) * 4
      const di = (y * width + x) * 4
      out.data[di] = img.data[si] ?? 255
      out.data[di + 1] = img.data[si + 1] ?? 255
      out.data[di + 2] = img.data[si + 2] ?? 255
      out.data[di + 3] = img.data[si + 3] ?? 255
    }
  }
  return out
}

function pad(img: PNG, w: number, h: number): PNG {
  if (img.width === w && img.height === h) return img
  const out = new PNG({ width: w, height: h })
  out.data.fill(255)
  PNG.bitblt(img, out, 0, 0, Math.min(img.width, w), Math.min(img.height, h), 0, 0)
  return out
}
