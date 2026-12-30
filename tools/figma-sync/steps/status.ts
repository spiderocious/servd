import { existsSync, readdirSync } from 'node:fs'
import type { Flags } from '../cli.ts'
import type { Inventory, LedgerItem, Manifest } from '../lib/contract.ts'
import { readJsonOr } from '../lib/io.ts'
import { P } from '../lib/paths.ts'
import { loadState } from './snapshot.ts'

/** `status` — where the pipeline stands (no Figma calls). */
export function status(flags: Flags): void {
  const st = loadState()
  const inv = readJsonOr<Inventory | null>(P.inventory, null)
  const man = readJsonOr<Manifest | null>(P.manifest, null)
  const ledger = readJsonOr<LedgerItem[]>(P.ledger, [])
  const blocked = existsSync(P.reports) ? readdirSync(P.reports).filter((f) => f.startsWith('blocked-')) : []
  const lite = inv?.frames.filter((f) => f.lite).length ?? 0
  const out = {
    figmaVersion: inv?.figmaVersion ?? null,
    lastSnapshot: st.lastSnapshotVersion,
    previousSnapshot: st.previousSnapshotVersion,
    frames: inv?.frames.length ?? 0,
    liteFrames: lite,
    manifest: man?.stats ?? null,
    ledger: { open: ledger.filter((l) => l.status === 'open').length, applied: ledger.filter((l) => l.status === 'applied').length, other: ledger.filter((l) => l.status !== 'open' && l.status !== 'applied').length },
    blocked,
  }
  process.stdout.write(flags.json ? `${JSON.stringify(out, null, 2)}\n` : [
    `Figma version   ${out.figmaVersion ?? '—'}`,
    `snapshots       last ${out.lastSnapshot ?? '—'} · previous ${out.previousSnapshot ?? '—'}`,
    `frames          ${out.frames} (${lite} lite — full trees arrive on their first change)`,
    `manifest        ${man ? `${man.stats['mappedScreens']} screens · ${man.stats['mappedFrames']} frames · ${man.stats['framesWithoutCode']} frames without code · ${man.stats['codeWithoutFrames']} code screens without frames` : 'not built — run `pnpm figma map`'}`,
    `ledger          ${out.ledger.open} open · ${out.ledger.applied} applied · ${out.ledger.other} other`,
    `blocked         ${blocked.length ? blocked.join(', ') : 'none'}`,
    '',
  ].join('\n'))
}
