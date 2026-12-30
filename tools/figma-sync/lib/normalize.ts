import type { NNode } from './contract.ts'
import type { RawNode } from './figma-rest.ts'
import { frameHash, stableStringify } from './shared.ts'

/**
 * Normalize a raw Figma subtree to what counts as "a design change" (sprint 018 §6.4). Kept: text,
 * fills/strokes (+ bound variable ids), typography, auto-layout, relative size, component + variant
 * props, visibility, opacity, effects, child order. Dropped: canvas x/y, plugin data, export settings,
 * ids inside instances — so moving a frame on the canvas or a re-save never fakes a change.
 */
export function normalize(node: RawNode, isRoot = true, shallow = false): NNode {
  const out: NNode = { t: node.type, n: node.name }
  const bb = node.absoluteBoundingBox
  if (bb) {
    out.w = round(bb.width)
    out.h = round(bb.height)
  }
  if (node.visible === false) out.vis = false
  if (typeof node.opacity === 'number' && node.opacity < 0.999) out.op = round(node.opacity, 2)
  if (typeof node.characters === 'string') out.text = node.characters
  if (node.type === 'TEXT' && node.style) out.font = font(node.style)
  const fills = paints(node.fills)
  if (fills.length) out.fills = fills
  const strokes = paints(node.strokes)
  if (strokes.length) {
    out.strokes = strokes
    if (typeof node.strokeWeight === 'number') out.sw = round(node.strokeWeight)
  }
  if (node.rectangleCornerRadii && new Set(node.rectangleCornerRadii).size > 1) out.r = node.rectangleCornerRadii.map((x) => round(x))
  else if (typeof node.cornerRadius === 'number' && node.cornerRadius > 0) out.r = round(node.cornerRadius)
  const fx = effects(node.effects)
  if (fx.length) out.fx = fx
  if (node.layoutMode && node.layoutMode !== 'NONE') {
    out.layout = {
      mode: node.layoutMode,
      gap: round(node.itemSpacing ?? 0),
      pad: [node.paddingTop, node.paddingRight, node.paddingBottom, node.paddingLeft].map((p) => round(p ?? 0)).join(' '),
      main: node.primaryAxisAlignItems ?? 'MIN',
      cross: node.counterAxisAlignItems ?? 'MIN',
      ...(node.layoutWrap && node.layoutWrap !== 'NO_WRAP' ? { wrap: node.layoutWrap } : {}),
    }
  }
  if (node.componentId) {
    const props: Record<string, string> = {}
    for (const [k, v] of Object.entries(node.componentProperties ?? {})) {
      if (v.type === 'VARIANT' || v.type === 'BOOLEAN' || v.type === 'TEXT') props[k.replace(/#\d+:\d+$/, '')] = String(v.value)
    }
    out.comp = Object.keys(props).length ? { id: node.componentId, props } : { id: node.componentId }
  }
  if (shallow) return out
  // Instances below the frame root: the component + its overridden layers only, never a copy of the
  // component's own layers (captured once where it's defined). Mirrors mcp/export.js exactly.
  if (node.type === 'INSTANCE' && !isRoot) {
    const ov = instanceOverrides(node)
    if (ov.length) out.ov = ov
    return out
  }
  if (node.children?.length) out.c = node.children.map((c) => normalize(c, false))
  return out
}

/** Index an instance's descendants by id with their path relative to the instance (same `#k` rule as the plugin). */
function instanceOverrides(inst: RawNode): Array<NNode & { p: string }> {
  const byId = new Map<string, { node: RawNode; path: string }>()
  const walk = (n: RawNode, path: string): void => {
    const seen = new Map<string, number>()
    for (const c of n.children ?? []) {
      const k = seen.get(c.name) ?? 0
      seen.set(c.name, k + 1)
      const p = `${path ? `${path}/` : ''}${c.name}${k > 0 ? `#${k}` : ''}`
      byId.set(c.id, { node: c, path: p })
      walk(c, p)
    }
  }
  walk(inst, '')
  const out: Array<NNode & { p: string }> = []
  for (const ov of inst.overrides ?? []) {
    if (ov.id === inst.id) continue
    const hit = byId.get(ov.id)
    if (!hit) continue
    out.push({ ...normalize(hit.node, false, true), p: hit.path })
  }
  return out.sort((a, b) => (a.p < b.p ? -1 : a.p > b.p ? 1 : 0))
}

/** Route-neutral: the MCP plugin exporter computes the very same hash (mcp/shared.js). */
export function hashTree(tree: NNode): string {
  return frameHash(tree)
}

export interface FlatNode {
  t: string
  props: Record<string, string>
}

/**
 * Flatten a tree to `path → props`, path = the chain of layer names with `#k` for repeated sibling
 * names. Layer ids aren't used: designers rebuild layers, and a stable name path survives that.
 */
export function flatten(tree: NNode): Map<string, FlatNode> {
  const out = new Map<string, FlatNode>()
  const walk = (n: NNode, path: string): void => {
    out.set(path, { t: n.t, props: propsOf(n) })
    for (const o of n.ov ?? []) out.set(`${path}/${o.p}`, { t: o.t, props: propsOf(o) })
    const seen = new Map<string, number>()
    for (const c of n.c ?? []) {
      const k = seen.get(c.n) ?? 0
      seen.set(c.n, k + 1)
      walk(c, `${path}/${c.n}${k ? `#${k}` : ''}`)
    }
  }
  walk(tree, tree.n)
  return out
}

function propsOf(n: NNode): Record<string, string> {
  const p: Record<string, string> = {}
  if (n.w !== undefined) p['size'] = `${n.w}×${n.h ?? 0}`
  if (n.text !== undefined) p['text'] = n.text
  if (n.font) {
    const { lineHeightPx, letterSpacing, ...face } = n.font
    p['font'] = stableStringify(face)
    if (lineHeightPx !== undefined || letterSpacing !== undefined) p['font-metrics'] = `lh ${lineHeightPx ?? '-'} ls ${letterSpacing ?? '-'}`
  }
  if (n.fills) p['fills'] = n.fills.join(' | ')
  if (n.strokes) p['strokes'] = `${n.strokes.join(' | ')} @${n.sw ?? 1}`
  if (n.r !== undefined) p['radius'] = String(n.r)
  if (n.op !== undefined) p['opacity'] = String(n.op)
  if (n.vis === false) p['visible'] = 'false'
  if (n.fx) p['effects'] = n.fx.join(' | ')
  if (n.layout) p['layout'] = stableStringify(n.layout)
  if (n.comp) p['component'] = n.comp.id + (n.comp.props ? ` ${stableStringify(n.comp.props)}` : '')
  return p
}

/** All visible text in a tree, in reading order — the input to text-check. */
export function texts(tree: NNode): string[] {
  const out: string[] = []
  const walk = (n: NNode): void => {
    if (n.vis === false) return
    if (n.text !== undefined && n.text.trim()) out.push(n.text.trim())
    for (const o of n.ov ?? []) if (o.vis !== false && o.text?.trim()) out.push(o.text.trim())
    for (const c of n.c ?? []) walk(c)
  }
  walk(tree)
  return out
}

export function componentIds(tree: NNode): string[] {
  const out = new Set<string>()
  const walk = (n: NNode): void => {
    if (n.comp) out.add(n.comp.id)
    for (const o of n.ov ?? []) if (o.comp) out.add(o.comp.id)
    for (const c of n.c ?? []) walk(c)
  }
  walk(tree)
  return [...out]
}

function round(x: number, dp = 1): number {
  const f = 10 ** dp
  return Math.round(x * f) / f
}

function hex(c: { r: number; g: number; b: number; a?: number }, opacity = 1): string {
  const h = (v: number): string => Math.round(v * 255).toString(16).padStart(2, '0')
  const a = (c.a ?? 1) * opacity
  return `#${h(c.r)}${h(c.g)}${h(c.b)}${a < 0.999 ? h(a) : ''}`
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null
}

function paints(list: unknown[] | undefined): string[] {
  const out: string[] = []
  for (const p of list ?? []) {
    if (!isRecord(p) || p['visible'] === false) continue
    const type = String(p['type'])
    const opacity = typeof p['opacity'] === 'number' ? p['opacity'] : 1
    const bound = isRecord(p['boundVariables']) && isRecord(p['boundVariables']['color']) ? String(p['boundVariables']['color']['id']) : null
    if (type === 'SOLID' && isRecord(p['color'])) {
      const c = p['color'] as { r: number; g: number; b: number; a?: number }
      out.push(`${hex(c, opacity)}${bound ? `{${bound}}` : ''}`)
    } else if (type.startsWith('GRADIENT') && Array.isArray(p['gradientStops'])) {
      const stops = (p['gradientStops'] as Array<{ color: { r: number; g: number; b: number; a?: number } }>).map((s) => hex(s.color))
      out.push(`${type.toLowerCase()}(${stops.join(',')})`)
    } else if (type === 'IMAGE') {
      out.push(`image(${String(p['scaleMode'] ?? 'FILL')})`)
    } else out.push(type.toLowerCase())
  }
  return out
}

function effects(list: unknown[] | undefined): string[] {
  const out: string[] = []
  for (const e of list ?? []) {
    if (!isRecord(e) || e['visible'] === false) continue
    const off = isRecord(e['offset']) ? `${String(e['offset']['x'])},${String(e['offset']['y'])}` : ''
    const col = isRecord(e['color']) ? hex(e['color'] as { r: number; g: number; b: number; a?: number }) : ''
    out.push(`${String(e['type']).toLowerCase()}(${off} r${String(e['radius'] ?? 0)} ${col})`.replace(/\s+\)/, ')'))
  }
  return out
}

function font(style: Record<string, unknown>): Record<string, string | number> {
  const f: Record<string, string | number> = {}
  for (const k of ['fontFamily', 'fontWeight', 'fontSize', 'letterSpacing', 'textAlignHorizontal', 'textCase', 'textDecoration']) {
    const v = style[k]
    if (typeof v === 'number') f[k] = round(v, 2)
    else if (typeof v === 'string') f[k] = v
  }
  // The plugin API always reports letter spacing; REST may omit it when it's 0 — emit the same default.
  if (f['letterSpacing'] === undefined && typeof f['fontSize'] === 'number') f['letterSpacing'] = 0
  // AUTO line height ("INTRINSIC_%") is reported as 'auto' — the plugin API can't compute Figma's px for it.
  if (style['lineHeightUnit'] === 'INTRINSIC_%') f['lineHeightPx'] = 'auto'
  else if (typeof style['lineHeightPx'] === 'number') f['lineHeightPx'] = round(style['lineHeightPx'], 2)
  // Figma's defaults are dropped so the REST and plugin routes agree (the plugin always reports them).
  if (f['textCase'] === 'ORIGINAL') delete f['textCase']
  if (f['textDecoration'] === 'NONE') delete f['textDecoration']
  return f
}
