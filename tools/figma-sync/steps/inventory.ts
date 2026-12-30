import type { Config, Inventory, InventoryFrame } from '../lib/contract.ts'
import { FigmaRest, type RawNode } from '../lib/figma-rest.ts'
import { log, readJson, readJsonOr, writeJson } from '../lib/io.ts'
import { classifyFrame, parseFrameName } from '../lib/parse-name.ts'
import { P } from '../lib/paths.ts'

const CONTAINERS = new Set(['SECTION'])

/**
 * `inventory` — pages → sections → frames for the whole file (sprint 018 §5). Light calls only: one
 * shallow file read, then breadth-first `nodes?depth=1` over every in-scope page, then each level of
 * sections, batched across pages. Frame subtrees (hashes, text, components) come from `snapshot`.
 */
export async function inventory(client: FigmaRest, cfg: Config, opts: { page?: string } = {}): Promise<Inventory> {
  const file = await client.fileShallow()
  const allPages = (file.document.children ?? []).map((p) => ({ id: p.id, name: p.name }))
  const inScope = new Set(cfg.pages.map((p) => p.id))
  const wanted = cfg.pages.filter((p) => !opts.page || p.name === opts.page || p.id === opts.page).map((p) => p.id)
  log(`inventory: "${file.name}" v${file.version} — ${allPages.length} pages, walking ${wanted.length}`)

  const frames: InventoryFrame[] = []
  const unparsed: string[] = []
  // queue entries: [nodeId, pageId, sectionPath]
  let level: Array<[string, string, string[]]> = wanted.map((id) => [id, id, []])
  while (level.length) {
    const next: Array<[string, string, string[]]> = []
    for (const batch of chunk(level, 40)) {
      const res = await client.nodes(batch.map(([id]) => id), 1)
      for (const [id, pageId, sectionPath] of batch) {
        const doc = res.nodes[id]?.document
        if (!doc) continue
        for (const child of doc.children ?? []) {
          if (CONTAINERS.has(child.type)) {
            next.push([child.id, pageId, [...sectionPath, child.name]])
            continue
          }
          frames.push(toFrame(child, pageId, sectionPath, unparsed))
        }
      }
    }
    level = next
  }

  // Carry snapshot-derived fields forward; `snapshot` refreshes them for changed frames.
  const prev = readJsonOr<Inventory | null>(P.inventory, null)
  const prevById = new Map((prev?.frames ?? []).map((f) => [f.id, f]))
  for (const f of frames) {
    const old = prevById.get(f.id)
    if (old?.hash) Object.assign(f, { hash: old.hash, sections: old.sections, componentIds: old.componentIds, textCount: old.textCount })
  }

  const inv: Inventory = {
    schemaVersion: 1,
    fileKey: cfg.fileKey,
    figmaVersion: file.version,
    lastModified: file.lastModified,
    generatedAt: new Date().toISOString(),
    source: 'rest',
    pages: allPages.map((p) => ({ ...p, inScope: inScope.has(p.id), frameCount: frames.filter((f) => f.pageId === p.id).length })),
    frames: opts.page && prev ? mergePage(prev.frames, frames, wanted) : frames,
    unparsed,
  }
  writeJson(P.inventory, inv)
  log(`inventory: ${inv.frames.length} frames (${inv.frames.filter((f) => f.kind === 'screen').length} screens), ${unparsed.length} unparsed names → ${P.inventory}`)
  return inv
}

export function toFrame(node: RawNode, pageId: string, sectionPath: string[], unparsed: string[]): InventoryFrame {
  const w = node.absoluteBoundingBox?.width ?? 0
  const h = node.absoluteBoundingBox?.height ?? 0
  const kind = classifyFrame(node.name, node.type, w, h)
  const parsed = parseFrameName(node.name, w, sectionPath)
  if (!parsed.ok && kind === 'screen') unparsed.push(`${node.id} ${node.name}`)
  const { ok: _ok, ...p } = parsed
  return { id: node.id, name: node.name, pageId, sectionPath, kind, parsed: p, size: [Math.round(w), Math.round(h)], source: 'rest' }
}

function mergePage(prev: InventoryFrame[], fresh: InventoryFrame[], pageIds: string[]): InventoryFrame[] {
  const pages = new Set(pageIds)
  return [...prev.filter((f) => !pages.has(f.pageId)), ...fresh]
}

export function chunk<T>(list: T[], size: number): T[][] {
  const out: T[][] = []
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size))
  return out
}

export function loadConfig(): Config {
  return readJson<Config>(P.config)
}
