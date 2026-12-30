#!/usr/bin/env node
/**
 * pnpm figma <step> [flags]   — sprint 018 Figma sync (ai-engineering/sprints/018-30-12-2026-figma-sync).
 *
 * Steps: inventory · snapshot · map · annotate · diff · text-check · visual-check · all
 *        status · mcp-script · import-mcp   (the MCP route — see .claude/skills/figma-sync)
 * Flags: --page=<name|id> --app=<app> --frames=<id,id> --screens=<key,key> --skip=<step,step>
 *        --force --dry-run --json --limit=<n> --breakpoints=desktop,mobile --themes=light
 * Exit:  0 ok · 1 error (don't fall back) · 2 nothing to do · 75 blocked (finish via the Figma MCP)
 */
import { annotate } from './steps/annotate.ts'
import { diff } from './steps/diff.ts'
import { importMcp, mcpScript } from './steps/import-mcp.ts'
import { inventory, loadConfig } from './steps/inventory.ts'
import { map } from './steps/map.ts'
import { finalize, snapshot } from './steps/snapshot.ts'
import { status } from './steps/status.ts'
import { textCheck } from './steps/text-check.ts'
import { visualCheck } from './steps/visual-check.ts'
import { BlockedError, EXIT, NothingToDo } from './lib/errors.ts'
import { FigmaRest } from './lib/figma-rest.ts'
import { log, readJson } from './lib/io.ts'
import { P } from './lib/paths.ts'
import type { Inventory } from './lib/contract.ts'

export interface Flags {
  page?: string
  app?: string
  frames?: string[]
  screens?: string[]
  skip: Set<string>
  force: boolean
  dryRun: boolean
  json: boolean
  limit?: number
  breakpoints?: string[]
  themes?: string[]
  pageId?: string
  mode?: string
  file?: string
  version?: string
  timeBudget?: number
  rawBudget?: number
  fromTranscript?: string
  start?: number
  since?: string
  rest: string[]
}

export function parseFlags(argv: string[]): Flags {
  const f: Flags = { skip: new Set(), force: false, dryRun: false, json: false, rest: [] }
  const BOOLEAN = new Set(['force', 'dry-run', 'json'])
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i] ?? ''
    const m = /^--([a-z-]+)(?:=(.*))?$/.exec(a)
    if (!m) { f.rest.push(a); continue }
    const k = m[1] ?? ''
    let v = m[2]
    // `--app kitchen` and `--app=kitchen` are the same; boolean flags never take a value.
    if (v === undefined && !BOOLEAN.has(k) && argv[i + 1] !== undefined && !argv[i + 1]!.startsWith('--')) v = argv[++i]
    v ??= ''
    const list = v.split(',').map((s) => s.trim()).filter(Boolean)
    switch (k) {
      case 'page': f.page = v; break
      case 'app': f.app = v; break
      case 'frames': f.frames = list; break
      case 'screens': f.screens = list; break
      case 'skip': list.forEach((s) => f.skip.add(s)); break
      case 'force': f.force = true; break
      case 'dry-run': f.dryRun = true; break
      case 'json': f.json = true; break
      case 'limit': f.limit = Number(v); break
      case 'breakpoints': f.breakpoints = list; break
      case 'themes': f.themes = list; break
      case 'page-id': f.pageId = v; break
      case 'mode': f.mode = v; break
      case 'file': f.file = v; break
      case 'version': f.version = v; break
      case 'time-budget': f.timeBudget = Number(v); break
      case 'raw-budget': f.rawBudget = Number(v); break
      case 'from-transcript': f.fromTranscript = v; break
      case 'start': f.start = Number(v); break
      case 'since': f.since = v; break
      default: throw new Error(`unknown flag --${k}`)
    }
  }
  return f
}

const ALL = ['inventory', 'snapshot', 'map', 'annotate', 'diff', 'text-check', 'visual-check'] as const

async function run(step: string, flags: Flags): Promise<number> {
  const cfg = loadConfig()
  const rest = (): FigmaRest => FigmaRest.fromEnv(cfg.fileKey)
  const pageOpt = flags.page ? { page: flags.page } : {}
  switch (step) {
    case 'inventory': await inventory(rest(), cfg, pageOpt); return EXIT.ok
    case 'snapshot':
      await snapshot(rest(), cfg, { force: flags.force, ...(flags.frames ? { frames: flags.frames } : {}), ...pageOpt })
      return EXIT.ok
    case 'map': map(cfg, { dryRun: flags.dryRun }); return EXIT.ok
    case 'annotate': annotate({ dryRun: flags.dryRun }); return EXIT.ok
    case 'diff': await diff(cfg, flags); return EXIT.ok
    case 'text-check': return textCheck(cfg, flags)
    case 'visual-check': return visualCheck(cfg, flags, rest)
    case 'mcp-script': await mcpScript(cfg, flags); return EXIT.ok
    case 'import-mcp': await importMcp(cfg, flags); return EXIT.ok
    case 'status': status(flags); return EXIT.ok
    case 'reindex': {
      // Recompute inventory fields (sections, components, text counts) from the stored snapshots. No Figma calls.
      const inv = readJson<Inventory>(P.inventory)
      finalize(inv.figmaVersion, inv, inv.frames.length, 'reindex')
      return EXIT.ok
    }
    case 'all': {
      let code: number = EXIT.ok
      for (const s of ALL) {
        if (flags.skip.has(s)) { log(`— skip ${s}`); continue }
        log(`\n=== ${s} ===`)
        try {
          const c = await run(s, flags)
          if (c !== EXIT.ok) code = c
        } catch (err) {
          if (err instanceof NothingToDo) { log(`  (nothing to do: ${err.message})`); continue }
          throw err
        }
      }
      return code
    }
    default:
      log(`unknown step "${step}". Steps: ${[...ALL, 'mcp-script', 'import-mcp', 'status', 'all'].join(' · ')}`)
      return EXIT.error
  }
}

async function main(): Promise<void> {
  const [step = 'status', ...argv] = process.argv.slice(2)
  let flags: Flags
  try {
    flags = parseFlags(argv)
  } catch (err) {
    log(String(err))
    process.exit(EXIT.error)
  }
  try {
    process.exit(await run(step, flags))
  } catch (err) {
    if (err instanceof NothingToDo) { log(`nothing to do: ${err.message}`); process.exit(EXIT.nothing) }
    if (err instanceof BlockedError) {
      log(`BLOCKED (${err.reason}): ${err.message}\n→ finish this step through the Figma MCP (see .claude/skills/figma-sync/SKILL.md).`)
      process.exit(EXIT.blocked)
    }
    log(`ERROR: ${err instanceof Error ? (err.stack ?? err.message) : String(err)}`)
    process.exit(EXIT.error)
  }
}

if (import.meta.url === `file://${process.argv[1]}`) void main()
