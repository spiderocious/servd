// figma-sync MCP exporter — run READ-ONLY through the Figma MCP `use_figma` tool (sprint 018 §8).
// It produces the SAME normalized tree and the SAME frame hash as the REST route
// (web/tools/figma-sync/lib/normalize.ts + mcp/shared.js), so either route's snapshot diffs cleanly
// against the other's. It never mutates the file.
//
// Don't hand-edit the constants: `pnpm figma mcp-script --mode=… --page-id=… [--frames=…]` prints a
// ready-to-run script (mcp/shared.js + this file, constants filled). Run it with use_figma, then feed the
// result to `pnpm figma import-mcp --file=<saved result>`.
//
// Every return is { kind:'figma-sync/mcp-export', v:1, mode, pageId, enc:'deflate64', data } — `data` is the
// raw-DEFLATE + base64url JSON payload (use_figma caps a return at 64 KB). Modes:
//   inventory → { frames:[{id,name,type,sectionPath,w,h}] }                       one call per page
//   hashes    → { hashes:{frameId:hash}, remaining:[ids] }                         cheap change check
//   frames    → { frames:[{id,name,type,sectionPath,hash,tree}], components, remaining:[ids] }
//   sweep     → like frames, over every non-label frame on the page in canvas order from START;
//               returns `next` (resume index) or next:null when the page is done. No id list to paste.
//   lite      → like sweep, but per frame only the FULL hash + visible texts + top-level sections +
//               component ids (~1/40th the size). A cheap baseline; the first change to a lite frame is
//               reported at text/section level and its full tree is taken then.
// Whenever `remaining` is non-empty, run again with exactly those ids.
const MODE = '__MODE__'
const PAGE_ID = '__PAGE_ID__'
const FRAME_IDS = __FRAME_IDS__            // [] = every top-level frame on the page (hashes mode)
const START = __START__                    // sweep mode: index into the page's frame order to resume from
const MAX_RETURN = 63000                   // under use_figma's 64,000-byte cap, with room for the envelope
const RAW_BUDGET = __RAW_BUDGET__          // uncompressed JSON per call before packing (DEFLATE ≈ 10–12x incl. base64)
const TIME_BUDGET_MS = __TIME_BUDGET_MS__  // stop and hand back `remaining` before the call times out

const page = await figma.getNodeByIdAsync(PAGE_ID)
await figma.setCurrentPageAsync(page)

const r1 = (x) => Math.round(x * 10) / 10
const r2 = (x) => Math.round(x * 100) / 100
const h2 = (v) => Math.round(v * 255).toString(16).padStart(2, '0')
const hex = (c, op = 1) => {
  const a = (c.a === undefined ? 1 : c.a) * op
  return '#' + h2(c.r) + h2(c.g) + h2(c.b) + (a < 0.999 ? h2(a) : '')
}
const MIXED = figma.mixed

function paints(list) {
  const out = []
  if (!list || list === MIXED) return out
  for (const p of list) {
    if (p.visible === false) continue
    const op = typeof p.opacity === 'number' ? p.opacity : 1
    const bound = p.boundVariables && p.boundVariables.color ? p.boundVariables.color.id : null
    if (p.type === 'SOLID') out.push(hex(p.color, op) + (bound ? '{' + bound + '}' : ''))
    else if (p.type.indexOf('GRADIENT') === 0) out.push(p.type.toLowerCase() + '(' + p.gradientStops.map((s) => hex(s.color)).join(',') + ')')
    else if (p.type === 'IMAGE') out.push('image(' + (p.scaleMode || 'FILL') + ')')
    else out.push(String(p.type).toLowerCase())
  }
  return out
}

function effects(list) {
  const out = []
  if (!list) return out
  for (const e of list) {
    if (e.visible === false) continue
    const off = e.offset ? e.offset.x + ',' + e.offset.y : ''
    const col = e.color ? hex(e.color) : ''
    out.push((String(e.type).toLowerCase() + '(' + off + ' r' + (e.radius || 0) + ' ' + col + ')').replace(/\s+\)/, ')'))
  }
  return out
}

function font(n) {
  const at = (prop, get) => (n[prop] === MIXED ? get() : n[prop])
  const fn = at('fontName', () => n.getRangeFontName(0, 1))
  const f = {}
  if (fn && fn.family) f.fontFamily = fn.family
  const fw = at('fontWeight', () => n.getRangeFontWeight(0, 1))
  if (typeof fw === 'number') f.fontWeight = fw
  const fs = at('fontSize', () => n.getRangeFontSize(0, 1))
  if (typeof fs === 'number') f.fontSize = r2(fs)
  const lh = at('lineHeight', () => n.getRangeLineHeight(0, 1))
  if (lh && lh.unit === 'PIXELS') f.lineHeightPx = r2(lh.value)
  else if (lh && lh.unit === 'PERCENT' && typeof fs === 'number') f.lineHeightPx = r2((fs * lh.value) / 100)
  else if (lh && lh.unit === 'AUTO') f.lineHeightPx = 'auto'
  const ls = at('letterSpacing', () => n.getRangeLetterSpacing(0, 1))
  if (ls && typeof fs === 'number') f.letterSpacing = r2(ls.unit === 'PIXELS' ? ls.value : (fs * ls.value) / 100)
  if (n.textAlignHorizontal) f.textAlignHorizontal = n.textAlignHorizontal
  const tc = at('textCase', () => n.getRangeTextCase(0, 1))
  if (tc && tc !== 'ORIGINAL') f.textCase = tc
  const td = at('textDecoration', () => n.getRangeTextDecoration(0, 1))
  if (td && td !== 'NONE') f.textDecoration = td
  return f
}

const comps = {}
// Instances below the frame root are recorded as {component, variant props, size, ov:[overridden layers]}
// — never a full copy of the component's layers (those are captured once, where the component is
// defined). `shallow` = this node only (used for override entries). Same rule as lib/normalize.ts.
function relPath(inst, d) {
  const segs = []
  let x = d
  while (x && x.id !== inst.id) {
    const par = x.parent
    if (!par) break
    const same = par.children.filter((c) => c.name === x.name)
    const k = same.indexOf(x)
    segs.unshift(x.name + (k > 0 ? '#' + k : ''))
    x = par
  }
  return segs.join('/')
}

async function overridesOf(inst) {
  const out = []
  for (const ov of inst.overrides || []) {
    if (ov.id === inst.id) continue
    const d = await figma.getNodeByIdAsync(ov.id)
    if (!d) continue
    const s = await norm(d, false, true)
    s.p = relPath(inst, d)
    out.push(s)
  }
  out.sort((a, b) => (a.p < b.p ? -1 : a.p > b.p ? 1 : 0))
  return out
}

async function norm(n, isRoot = true, shallow = false) {
  const o = { t: n.type, n: n.name }
  const bb = n.absoluteBoundingBox
  if (bb) { o.w = r1(bb.width); o.h = r1(bb.height) }
  if (n.visible === false) o.vis = false
  if (typeof n.opacity === 'number' && n.opacity < 0.999) o.op = r2(n.opacity)
  if (n.type === 'TEXT') { o.text = n.characters; o.font = font(n) }
  const fills = 'fills' in n ? paints(n.fills === MIXED && n.type === 'TEXT' ? n.getRangeFills(0, 1) : n.fills) : []
  if (fills.length) o.fills = fills
  const strokes = 'strokes' in n ? paints(n.strokes) : []
  if (strokes.length) { o.strokes = strokes; if (typeof n.strokeWeight === 'number') o.sw = r1(n.strokeWeight) }
  if ('cornerRadius' in n) {
    if (n.cornerRadius === MIXED) o.r = [n.topLeftRadius, n.topRightRadius, n.bottomRightRadius, n.bottomLeftRadius].map(r1)
    else if (n.cornerRadius > 0) o.r = r1(n.cornerRadius)
  }
  const fx = 'effects' in n ? effects(n.effects) : []
  if (fx.length) o.fx = fx
  if ('layoutMode' in n && n.layoutMode && n.layoutMode !== 'NONE') {
    o.layout = {
      mode: n.layoutMode, gap: r1(n.itemSpacing || 0),
      pad: [n.paddingTop, n.paddingRight, n.paddingBottom, n.paddingLeft].map((p) => r1(p || 0)).join(' '),
      main: n.primaryAxisAlignItems || 'MIN', cross: n.counterAxisAlignItems || 'MIN',
    }
    if (n.layoutWrap && n.layoutWrap !== 'NO_WRAP') o.layout.wrap = n.layoutWrap
  }
  if (n.type === 'INSTANCE') {
    const main = await n.getMainComponentAsync()
    if (main) {
      const props = {}
      const cp = n.componentProperties || {}
      for (const k of Object.keys(cp)) {
        const v = cp[k]
        if (v.type === 'VARIANT' || v.type === 'BOOLEAN' || v.type === 'TEXT') props[k.replace(/#\d+:\d+$/, '')] = String(v.value)
      }
      o.comp = Object.keys(props).length ? { id: main.id, props } : { id: main.id }
      if (!comps[main.id]) {
        const set = main.parent && main.parent.type === 'COMPONENT_SET' ? main.parent.name : undefined
        comps[main.id] = set ? { id: main.id, key: main.key, name: main.name, setName: set } : { id: main.id, key: main.key, name: main.name }
      }
    }
  }
  if (shallow) return o
  if (n.type === 'INSTANCE' && !isRoot) {
    const ov = await overridesOf(n)
    if (ov.length) o.ov = ov
    return o
  }
  if ('children' in n && n.children.length) {
    o.c = []
    for (const c of n.children) o.c.push(await norm(c, false))
  }
  return o
}

function sectionPathOf(node) {
  const path = []
  let p = node.parent
  while (p && p.type !== 'PAGE') { if (p.type === 'SECTION') path.unshift(p.name); p = p.parent }
  return path
}

function topFrames() {
  const frames = []
  const walk = (parent) => {
    for (const c of parent.children) {
      if (c.type === 'SECTION') { walk(c); continue }
      frames.push(c)
    }
  }
  walk(page)
  return frames
}

// Claude Code moves a tool result over ~50 KB into a file and shows the agent a short preview; smaller
// results land inline in the agent's context. Padding every export just past that line keeps 60 KB
// payloads out of the agent's context on every call — the importer reads them from the transcript.
const PAD_TO = 52000
function pack(payload) {
  const json = JSON.stringify(payload)
  const data = packText(json)
  const env = { kind: 'figma-sync/mcp-export', v: 1, mode: MODE, pageId: page.id, pageName: page.name, exportedAt: new Date().toISOString(), enc: 'deflate64', rawBytes: json.length, data }
  const size = JSON.stringify(env).length
  if (size < PAD_TO) env.pad = '.'.repeat(PAD_TO - size)
  return env
}

const started = Date.now()
const outOfTime = () => Date.now() - started > TIME_BUDGET_MS

if (MODE === 'inventory') {
  const frames = topFrames().map((c) => {
    const bb = c.absoluteBoundingBox
    return { id: c.id, name: c.name, type: c.type, sectionPath: sectionPathOf(c), w: bb ? Math.round(bb.width) : 0, h: bb ? Math.round(bb.height) : 0 }
  })
  return pack({ frames })
}

// Canvas labels ("Label · …", "Row · …", text nodes) carry no UI — same rule as lib/parse-name.ts.
const isLabel = (n) => n.type === 'TEXT' || /^(note|label|row)\b/i.test(n.name)
const all = topFrames()
const sweepIds = all.filter((n) => !isLabel(n)).map((n) => n.id)
const ids = MODE === 'sweep' || MODE === 'lite' ? sweepIds.slice(START) : FRAME_IDS.length ? FRAME_IDS : all.map((f) => f.id)

if (MODE === 'hashes') {
  const hashes = {}
  const remaining = []
  for (const id of ids) {
    if (outOfTime()) { remaining.push(id); continue }
    const node = await figma.getNodeByIdAsync(id)
    if (!node) { hashes[id] = null; continue }
    hashes[id] = frameHash(await norm(node))
  }
  return pack({ hashes, remaining })
}

// MODE === 'frames'
const entries = []
let remaining = []
let rawBytes = 0
for (let i = 0; i < ids.length; i++) {
  if (outOfTime() || (entries.length && rawBytes > RAW_BUDGET)) { remaining = ids.slice(i); break }
  const node = await figma.getNodeByIdAsync(ids[i])
  if (!node) continue
  const tree = await norm(node)
  const entry = MODE === 'lite'
    ? { id: node.id, name: node.name, type: node.type, sectionPath: sectionPathOf(node), hash: frameHash(tree), lite: liteOf(tree) }
    : { id: node.id, name: node.name, type: node.type, sectionPath: sectionPathOf(node), hash: frameHash(tree), tree }
  rawBytes += JSON.stringify(entry).length
  entries.push(entry)
}
// Fit under the cap: drop frames from the end (back into `remaining`) until the packed result fits.
// Same rules as lib/normalize.ts texts()/componentIds(): visible text incl. instance overrides.
function liteOf(tree) {
  const texts = []
  const comps = {}
  const walk = (n) => {
    if (n.vis === false) return
    if (n.text !== undefined && n.text.trim()) texts.push(n.text.trim())
    if (n.comp) comps[n.comp.id] = 1
    for (const o of n.ov || []) {
      if (o.vis !== false && o.text && o.text.trim()) texts.push(o.text.trim())
      if (o.comp) comps[o.comp.id] = 1
    }
    for (const c of n.c || []) walk(c)
  }
  walk(tree)
  const sections = (tree.c || []).map((c) => ({ t: c.t, n: c.n, w: c.w, h: c.h, ...(c.vis === false ? { vis: false } : {}) }))
  return { w: tree.w, h: tree.h, t: tree.t, texts, comps: Object.keys(comps), sections }
}
const sweepNext = () => (MODE !== 'sweep' && MODE !== 'lite' ? undefined : remaining.length ? sweepIds.length - remaining.length : null)
let result = pack({ frames: entries, components: comps, remaining: MODE === 'sweep' || MODE === 'lite' ? [] : remaining, next: sweepNext(), total: sweepIds.length })
while (JSON.stringify(result).length > MAX_RETURN && entries.length > 1) {
  const keep = Math.max(1, Math.floor(entries.length * 0.85))
  const dropped = entries.splice(keep)
  remaining = dropped.map((e) => e.id).concat(remaining)
  result = pack({ frames: entries, components: comps, remaining: MODE === 'sweep' || MODE === 'lite' ? [] : remaining, next: sweepNext(), total: sweepIds.length })
}
if (JSON.stringify(result).length > MAX_RETURN) {
  // A single frame too big to return: send its children as separate units instead of failing.
  const only = entries[0]
  return pack({ frames: [], components: {}, remaining, tooBig: [{ id: only.id, name: only.name, childIds: (await figma.getNodeByIdAsync(only.id)).children.map((c) => c.id) }] })
}
return result
