import { join } from 'node:path'
import type { Flags } from '../cli.ts'
import { launchBrowser, startApp } from '../lib/app-runner.ts'
import { checkTargets, openTarget, type CheckTarget } from '../lib/check-targets.ts'
import type { Config } from '../lib/contract.ts'
import { EXIT } from '../lib/errors.ts'
import { log, today, writeJson, writeText, readJsonOr } from '../lib/io.ts'
import { texts } from '../lib/normalize.ts'
import { P } from '../lib/paths.ts'

interface TextResult {
  key: string
  frameId: string
  frame: string
  path: string
  copyTotal: number
  copyFound: number
  coverage: number
  missing: string[]
  extra: string[]
  error?: string
}

const norm = (s: string): string => s.toLowerCase().replace(/[’']/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim()
/** Design text that is sample DATA (amounts, counts, dates, times) rather than UI copy is not checked. */
const isData = (s: string): boolean => /\d/.test(s) || /[₦$€£]/.test(s)

/**
 * `text-check` — light design-vs-code check (sprint 018 §7.1). For every reproducible mapped frame:
 * render the route at the frame's size in mock mode, compare the frame's UI copy with the page text.
 * Reports design copy missing on screen and on-screen copy that isn't in the design.
 */
export async function textCheck(cfg: Config, flags: Flags): Promise<number> {
  const { targets, manual } = checkTargets(cfg, flags)
  if (!targets.length) {
    log('text-check: nothing reproducible to check (see manifest reproduce recipes)')
    return EXIT.nothing
  }
  log(`text-check: ${targets.length} frame(s) across ${new Set(targets.map((t) => t.screen.app)).size} app(s); ${manual.length} need a manual recipe`)
  const results: TextResult[] = []
  const browser = await launchBrowser()
  try {
    for (const app of [...new Set(targets.map((t) => t.screen.app))]) {
      const appCfg = cfg.apps[app]
      if (!appCfg) continue
      const running = await startApp(app, appCfg.dir)
      try {
        for (const t of targets.filter((x) => x.screen.app === app)) results.push(await checkOne(browser, running.url, t))
      } finally {
        await running.stop()
      }
    }
  } finally {
    await browser.close()
  }
  const stamp = today()
  // Same-day runs (e.g. one app, then another) accumulate: earlier rows stay unless this run re-checked that frame.
  const fresh = new Set([...results.map((r) => r.frameId), ...manual.map((m) => m.frame)]) // now-manual frames drop old rows too
  const prior = readJsonOr<{ results?: TextResult[]; manual?: typeof manual }>(join(P.reports, `${stamp}-text-check.json`), {})
  const checked = new Set(results.map((r) => r.frame))
  results.push(...(prior.results ?? []).filter((r) => !fresh.has(r.frameId) && !fresh.has(r.frame)))
  manual.push(...(prior.manual ?? []).filter((m) => !fresh.has(m.frame) && !checked.has(m.frame)))
  results.sort((a, b) => a.coverage - b.coverage)
  writeJson(join(P.reports, `${stamp}-text-check.json`), { generatedAt: new Date().toISOString(), results, manual })
  writeText(join(P.reports, `${stamp}-text-check.md`), render(results, manual))
  const avg = results.reduce((n, r) => n + r.coverage, 0) / Math.max(1, results.length)
  log(`text-check: average copy coverage ${(avg * 100).toFixed(0)}% over ${results.length} frame(s) → reports/${stamp}-text-check.md`)
  return EXIT.ok
}

async function checkOne(browser: import('@playwright/test').Browser, baseUrl: string, t: CheckTarget): Promise<TextResult> {
  const design = (t.snapshot.lite ? t.snapshot.lite.texts : texts(t.snapshot.tree)).map((s) => s.trim()).filter(Boolean)
  const copy = [...new Set(design.filter((s) => !isData(s) && s.length >= 2))]
  const base = { key: t.screen.key, frameId: t.frame.id, frame: t.frame.name, path: t.recipe.path ?? '' }
  const page = await browser.newPage()
  try {
    await openTarget(page, baseUrl, t)
    const body = norm(await page.evaluate(() => document.body.innerText))
    const missing = copy.filter((c) => !body.includes(norm(c)))
    const designJoined = norm(design.join(' \n '))
    const lines = (await page.evaluate(() => document.body.innerText)).split('\n').map((l) => l.trim()).filter((l) => l.length >= 3 && !isDataLine(l))
    const extra = [...new Set(lines.filter((l) => !designJoined.includes(norm(l))))].slice(0, 25)
    return { ...base, copyTotal: copy.length, copyFound: copy.length - missing.length, coverage: copy.length ? (copy.length - missing.length) / copy.length : 1, missing, extra }
  } catch (err) {
    return { ...base, copyTotal: copy.length, copyFound: 0, coverage: 0, missing: [], extra: [], error: err instanceof Error ? err.message.split('\n')[0] ?? 'error' : String(err) }
  } finally {
    await page.close()
  }
}

function isDataLine(s: string): boolean {
  return /\d/.test(s) || /[₦$€£]/.test(s)
}

function render(results: TextResult[], manual: Array<{ key: string; frame: string; why: string }>): string {
  const out = [`# Text check — ${new Date().toISOString().slice(0, 10)}`, '', 'Design UI copy vs what the app renders (mock mode, frame-sized viewport). Sample data in the design (numbers, amounts) is skipped. Lowest coverage first.', '', '| Screen | Frame | Coverage | Missing | Extra |', '|---|---|---|---|---|']
  for (const r of results) out.push(`| ${r.key} | ${r.frame} | ${r.error ? `error: ${r.error}` : `${Math.round(r.coverage * 100)}% (${r.copyFound}/${r.copyTotal})`} | ${r.missing.length} | ${r.extra.length} |`)
  out.push('')
  for (const r of results.filter((x) => x.missing.length || x.extra.length)) {
    out.push(`## ${r.key} — ${r.frame}`, `\`${r.path}\` · Figma \`${r.frameId}\``, '')
    if (r.missing.length) out.push('**In the design, not on screen:**', ...r.missing.map((m) => `- ${m}`), '')
    if (r.extra.length) out.push('**On screen, not in the design (review — may be invented copy or mock data):**', ...r.extra.map((m) => `- ${m}`), '')
  }
  if (manual.length) out.push('## Not checked automatically', '', ...manual.map((m) => `- ${m.key} — ${m.frame}: ${m.why}`), '')
  return `${out.join('\n')}\n`
}
