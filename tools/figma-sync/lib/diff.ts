import type { ChangeKind, FrameChange, Impact, NNode, Source } from './contract.ts'
import { flatten } from './normalize.ts'

const KIND_OF: Record<string, ChangeKind> = {
  text: 'text',
  fills: 'colour',
  strokes: 'colour',
  font: 'typography',
  'font-metrics': 'typography',
  size: 'layout',
  layout: 'layout',
  radius: 'layout',
  effects: 'colour',
  component: 'component',
  visible: 'visibility',
  opacity: 'visibility',
}

/**
 * When the two sides came from different routes (REST vs the MCP plugin exporter), line-height and
 * letter-spacing are skipped: REST reports computed px for AUTO line heights, the plugin API reports
 * "AUTO". Everything else the two exporters produce identically (sprint 018 §8).
 */
const ROUTE_SENSITIVE = new Set(['font-metrics'])

export interface DiffInput {
  before: NNode
  after: NNode
  beforeSource: Source
  afterSource: Source
}

/**
 * Compare two normalized frame trees. A route switch between snapshots never reports phantom changes.
 */
export function diffTrees({ before, after, beforeSource, afterSource }: DiffInput): FrameChange['changes'] {
  const mixed = beforeSource !== afterSource
  const a = flatten(before)
  const b = flatten(after)
  const changes: FrameChange['changes'] = []
  for (const [path, nb] of b) {
    const na = a.get(path)
    if (!na) {
      changes.push({ kind: 'added', path, after: summarise(nb.t, nb.props) })
      continue
    }
    const keys = new Set([...Object.keys(na.props), ...Object.keys(nb.props)])
    for (const k of keys) {
      if (mixed && ROUTE_SENSITIVE.has(k)) continue
      const va = na.props[k]
      const vb = nb.props[k]
      if (va === vb) continue
      changes.push({ kind: KIND_OF[k] ?? 'other', path: `${path} · ${k}`, ...(va !== undefined ? { before: va } : {}), ...(vb !== undefined ? { after: vb } : {}) })
    }
  }
  for (const [path, na] of a) if (!b.has(path)) changes.push({ kind: 'removed', path, before: summarise(na.t, na.props) })
  return collapse(changes)
}

/** An added/removed container already implies its children; report the top-most only. */
function collapse(changes: FrameChange['changes']): FrameChange['changes'] {
  const structural = new Map<string, ChangeKind>()
  for (const c of changes) if (c.kind === 'added' || c.kind === 'removed') structural.set(c.path, c.kind)
  return changes.filter((c) => {
    if (c.kind !== 'added' && c.kind !== 'removed') return true
    const parts = c.path.split('/')
    for (let i = parts.length - 1; i > 0; i--) if (structural.get(parts.slice(0, i).join('/')) === c.kind) return false
    return true
  })
}

function summarise(t: string, props: Record<string, string>): string {
  return props['text'] ? `${t} "${props['text'].slice(0, 80)}"` : t
}

/** A hint for /figma-apply, never a decision (sprint 018 §6.2). */
export function guessImpact(changes: FrameChange['changes']): Impact {
  const kinds = new Set(changes.map((c) => c.kind))
  const addedText = changes.some((c) => c.kind === 'added' && /TEXT|FRAME|INSTANCE/.test(c.after ?? ''))
  if (addedText && changes.filter((c) => c.kind === 'added').length >= 3) return 'needs-backend?'
  if (kinds.has('text') || kinds.has('added')) return 'ui+copy'
  return 'ui-only'
}
