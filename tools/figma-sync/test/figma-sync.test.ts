import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'
import { parseFlags } from '../cli.ts'
import type { NNode } from '../lib/contract.ts'
import { diffTrees, guessImpact } from '../lib/diff.ts'
import { BlockedError } from '../lib/errors.ts'
import { FigmaRest, retryAfterMs, type RawNode } from '../lib/figma-rest.ts'
import { flatten, hashTree, normalize, texts } from '../lib/normalize.ts'
import { classifyFrame, matchName, parseFrameName } from '../lib/parse-name.ts'
import { frameHash, packText, SHARED_SOURCE, stableStringify, unpackText } from '../lib/shared.ts'
import { liteCompare } from '../steps/diff.ts'

const here = dirname(fileURLToPath(import.meta.url))

describe('parse-name', () => {
  it('parses Feature · State · Breakpoint and the theme from the name or the section', () => {
    assert.deepEqual(parseFrameName('Orders · Preparing · Mobile', 390, []), { feature: 'Orders', state: ['Preparing'], breakpoint: 'mobile', theme: 'light', ok: true })
    assert.equal(parseFrameName('Shell · Dark · Collapsed', 1440, []).theme, 'dark')
    assert.equal(parseFrameName('Home · Light', 1440, ['🌙 Dark mode']).theme, 'light', 'name wins over section')
    assert.equal(parseFrameName('Orders · Incoming', 1440, ['🌙 Dark mode', '03 · Orders']).theme, 'dark')
    assert.equal(parseFrameName('Error · 404 · Web', 1440, []).breakpoint, 'desktop')
    assert.equal(parseFrameName('Untitled', 834, []).breakpoint, 'tablet', 'width fallback')
  })
  it('classifies frames and strips breakpoint/theme for matching', () => {
    assert.equal(classifyFrame('Label · MOBILE · 390', 'TEXT', 119, 17), 'note')
    assert.equal(classifyFrame('Dropdown · Area', 'FRAME', 288, 215), 'fragment')
    assert.equal(classifyFrame('Menu settings · Errors', 'FRAME', 1440, 1338), 'screen', 'Menu settings is a screen, not a fragment')
    assert.equal(matchName('Orders · Preparing · Dark · Mobile'), 'Orders · Preparing')
  })
})

describe('shared core', () => {
  it('canonical JSON is key-order independent and the hash follows it', () => {
    assert.equal(stableStringify({ b: 1, a: [1, { d: 2, c: 3 }] }), stableStringify({ a: [1, { c: 3, d: 2 }], b: 1 }))
    assert.equal(frameHash({ x: 1, y: 2 }), frameHash({ y: 2, x: 1 }))
    assert.notEqual(frameHash({ x: 1 }), frameHash({ x: 2 }))
  })
  it('DEFLATE transport round-trips anything, incl. unicode, and compresses repetitive JSON', () => {
    for (const s of ['', 'a', '₦1,000 — Orders · Preparing 🍲', 'x'.repeat(70000)]) assert.equal(unpackText(packText(s)), s)
    const json = JSON.stringify(Array.from({ length: 400 }, (_, i) => ({ t: 'TEXT', n: `Label ${i % 7}`, font: { fontFamily: 'Inter', fontSize: 14 }, fills: ['#1f1d1a{VariableID:abc/2002:51}'] })))
    assert.ok(packText(json).length * 8 < json.length, 'expected ≥8x on repetitive frame JSON')
  })
})

// ── The cross-route claim: the MCP plugin exporter and the REST normalizer agree byte-for-byte ──────
const solid = (r: number, g: number, b: number): { r: number; g: number; b: number } => ({ r, g, b })

function restFixture(): RawNode {
  return {
    id: '1:1', name: 'Orders · Preparing', type: 'FRAME', absoluteBoundingBox: { x: 500, y: 900, width: 1440, height: 900 },
    fills: [{ type: 'SOLID', color: { ...solid(1, 1, 1), a: 1 }, boundVariables: { color: { id: 'VariableID:k/1:2' } } }],
    layoutMode: 'VERTICAL', itemSpacing: 16, paddingTop: 24, paddingRight: 24, paddingBottom: 24, paddingLeft: 24, primaryAxisAlignItems: 'MIN', counterAxisAlignItems: 'CENTER',
    children: [
      { id: '1:2', name: 'Title', type: 'TEXT', characters: 'Preparing', absoluteBoundingBox: { x: 0, y: 0, width: 120, height: 32 },
        style: { fontFamily: 'Inter', fontWeight: 600, fontSize: 24, lineHeightPx: 32, lineHeightUnit: 'PIXELS', letterSpacing: 0, textAlignHorizontal: 'LEFT', textCase: 'ORIGINAL', textDecoration: 'NONE' },
        fills: [{ type: 'SOLID', color: { ...solid(0.12, 0.11, 0.1), a: 1 } }] },
      { id: '1:3', name: 'Card', type: 'RECTANGLE', cornerRadius: 12, absoluteBoundingBox: { x: 0, y: 0, width: 300, height: 120 },
        fills: [{ type: 'SOLID', color: { ...solid(0.5, 0.5, 0.5), a: 1 }, opacity: 0.5 }], strokes: [{ type: 'SOLID', color: { ...solid(0, 0, 0), a: 1 } }], strokeWeight: 1,
        effects: [{ type: 'DROP_SHADOW', visible: true, offset: { x: 0, y: 2 }, radius: 8, color: { r: 0, g: 0, b: 0, a: 0.1 } }] },
      { id: '1:4', name: 'Hidden', type: 'TEXT', visible: false, characters: 'secret', absoluteBoundingBox: { x: 0, y: 0, width: 10, height: 10 }, style: { fontFamily: 'Inter', fontWeight: 400, fontSize: 12, lineHeightUnit: 'INTRINSIC_%', lineHeightPx: 14.52 } },
      { id: '1:5', name: 'Primary', type: 'INSTANCE', componentId: '9:1', absoluteBoundingBox: { x: 0, y: 0, width: 140, height: 40 },
        componentProperties: { 'Size#3:1': { type: 'VARIANT', value: 'Large' }, 'Label#4:2': { type: 'TEXT', value: 'Mark ready' } },
        overrides: [{ id: 'I1:5;9:2', overriddenFields: ['characters'] }],
        children: [{ id: 'I1:5;9:2', name: 'Label', type: 'TEXT', characters: 'Mark ready', absoluteBoundingBox: { x: 0, y: 0, width: 80, height: 20 }, style: { fontFamily: 'Inter', fontWeight: 600, fontSize: 14, lineHeightPx: 20, lineHeightUnit: 'PIXELS', letterSpacing: 0 } }] },
    ],
  }
}

/** The same design as the plugin API presents it (different shapes: fontName, {unit,value}, mixed, async main). */
function pluginFixture(): Record<string, unknown> {
  const mixed = Symbol('mixed')
  const frame: Record<string, unknown> = {
    id: '1:1', name: 'Orders · Preparing', type: 'FRAME', absoluteBoundingBox: { x: 500, y: 900, width: 1440, height: 900 },
    fills: [{ type: 'SOLID', color: solid(1, 1, 1), opacity: 1, boundVariables: { color: { id: 'VariableID:k/1:2' } } }], strokes: [], effects: [],
    cornerRadius: 0, layoutMode: 'VERTICAL', itemSpacing: 16, paddingTop: 24, paddingRight: 24, paddingBottom: 24, paddingLeft: 24,
    primaryAxisAlignItems: 'MIN', counterAxisAlignItems: 'CENTER', layoutWrap: 'NO_WRAP', visible: true, opacity: 1,
  }
  const text = (id: string, name: string, chars: string, extra: Record<string, unknown>): Record<string, unknown> => ({
    id, name, type: 'TEXT', characters: chars, visible: true, opacity: 1, fills: [], strokes: [], effects: [],
    fontName: { family: 'Inter', style: 'Regular' }, letterSpacing: { unit: 'PERCENT', value: 0 }, textCase: 'ORIGINAL', textDecoration: 'NONE', ...extra,
  })
  const title = text('1:2', 'Title', 'Preparing', { absoluteBoundingBox: { x: 0, y: 0, width: 120, height: 32 }, fontWeight: 600, fontSize: 24, lineHeight: { unit: 'PIXELS', value: 32 }, textAlignHorizontal: 'LEFT', fills: [{ type: 'SOLID', color: solid(0.12, 0.11, 0.1), opacity: 1 }] })
  const card = { id: '1:3', name: 'Card', type: 'RECTANGLE', visible: true, opacity: 1, cornerRadius: 12, absoluteBoundingBox: { x: 0, y: 0, width: 300, height: 120 },
    fills: [{ type: 'SOLID', color: solid(0.5, 0.5, 0.5), opacity: 0.5 }], strokes: [{ type: 'SOLID', color: solid(0, 0, 0), opacity: 1 }], strokeWeight: 1,
    effects: [{ type: 'DROP_SHADOW', visible: true, offset: { x: 0, y: 2 }, radius: 8, color: { r: 0, g: 0, b: 0, a: 0.1 } }] }
  const hidden = text('1:4', 'Hidden', 'secret', { visible: false, absoluteBoundingBox: { x: 0, y: 0, width: 10, height: 10 }, fontWeight: 400, fontSize: 12, lineHeight: { unit: 'AUTO' } })
  const label = text('I1:5;9:2', 'Label', 'Mark ready', { absoluteBoundingBox: { x: 0, y: 0, width: 80, height: 20 }, fontWeight: 600, fontSize: 14, lineHeight: { unit: 'PIXELS', value: 20 }, letterSpacing: { unit: 'PIXELS', value: 0 } })
  const main = { id: '9:1', key: 'k91', name: 'Size=Large', parent: { type: 'COMPONENT_SET', name: 'Button' } }
  const inst: Record<string, unknown> = { id: '1:5', name: 'Primary', type: 'INSTANCE', visible: true, opacity: 1, fills: [], strokes: [], effects: [], cornerRadius: 0,
    absoluteBoundingBox: { x: 0, y: 0, width: 140, height: 40 }, getMainComponentAsync: async () => main,
    componentProperties: { 'Size#3:1': { type: 'VARIANT', value: 'Large' }, 'Label#4:2': { type: 'TEXT', value: 'Mark ready' } },
    overrides: [{ id: 'I1:5;9:2', overriddenFields: ['characters'] }], children: [label], layoutMode: 'NONE' }
  label['parent'] = inst
  frame['children'] = [title, card, hidden, inst]
  for (const c of frame['children'] as Array<Record<string, unknown>>) c['parent'] = frame
  const page = { id: '0:9', name: 'Kitchen', type: 'PAGE', children: [frame] }
  frame['parent'] = page
  const byId = new Map<string, unknown>([['0:9', page], ['1:1', frame], ['1:5', inst], ['I1:5;9:2', label]])
  return { mixed, page, byId }
}

async function runPluginExporter(mode: 'frames' | 'hashes'): Promise<{ frames?: Array<{ hash: string; tree: NNode }>; hashes?: Record<string, string> }> {
  const fx = pluginFixture()
  const byId = fx['byId'] as Map<string, unknown>
  const figma = { mixed: fx['mixed'], getNodeByIdAsync: async (id: string) => byId.get(id) ?? null, setCurrentPageAsync: async () => undefined }
  const exportJs = readFileSync(join(here, '..', 'mcp', 'export.js'), 'utf8')
    .replace("'__MODE__'", JSON.stringify(mode)).replace("'__PAGE_ID__'", '"0:9"').replace('__FRAME_IDS__', '["1:1"]')
    .replace('__TIME_BUDGET_MS__', '45000').replace('__RAW_BUDGET__', '620000').replace('__START__', '0')
  // eslint-disable-next-line @typescript-eslint/no-implied-eval -- running the real plugin script against a fake `figma`
  const run = new Function('figma', `return (async () => {\n${SHARED_SOURCE}\n${exportJs}\n})()`) as (f: unknown) => Promise<{ data: string; pad?: string }>
  const env = await run(figma)
  assert.ok(JSON.stringify(env).length >= 52000, 'exports are padded past the inline-result threshold')
  return JSON.parse(unpackText(env.data)) as { frames?: Array<{ hash: string; tree: NNode }>; hashes?: Record<string, string> }
}

describe('REST and MCP routes agree', () => {
  it('the plugin exporter produces exactly the REST normalizer tree and hash', async () => {
    const rest = normalize(restFixture())
    const out = await runPluginExporter('frames')
    const plugin = out.frames?.[0]
    assert.ok(plugin)
    assert.deepEqual(plugin.tree, rest)
    assert.equal(plugin.hash, hashTree(rest))
  })
  it('hashes mode returns the same hash without the tree', async () => {
    const out = await runPluginExporter('hashes')
    assert.equal(out.hashes?.['1:1'], hashTree(normalize(restFixture())))
  })
  it('instances collapse to component + overrides; hidden text is kept but excluded from texts()', () => {
    const t = normalize(restFixture())
    const inst = t.c?.[3]
    assert.equal(inst?.comp?.id, '9:1')
    assert.deepEqual(inst?.comp?.props, { Size: 'Large', Label: 'Mark ready' })
    assert.equal(inst?.c, undefined)
    assert.equal(inst?.ov?.[0]?.p, 'Label')
    assert.deepEqual(texts(t), ['Preparing', 'Mark ready'])
    assert.equal(t.c?.[2]?.font?.['lineHeightPx'], 'auto')
  })
})

describe('diff', () => {
  const base = (): NNode => normalize(restFixture())
  it('reports text, colour, layout, added and removed with paths', () => {
    const a = base()
    const b = base()
    const title = b.c?.[0]
    const card = b.c?.[1]
    assert.ok(title && card)
    title.text = 'Cooking'
    card.fills = ['#ff0000']
    card.r = 16
    b.c?.push({ t: 'TEXT', n: 'Badge', text: 'New' })
    b.c?.splice(2, 1)
    const ch = diffTrees({ before: a, after: b, beforeSource: 'rest', afterSource: 'mcp' })
    const kinds = ch.map((c) => `${c.kind}:${c.path.split('/').pop()}`)
    assert.ok(kinds.includes('text:Title · text'))
    assert.ok(kinds.includes('colour:Card · fills'))
    assert.ok(kinds.includes('layout:Card · radius'))
    assert.ok(kinds.includes('added:Badge'))
    assert.ok(kinds.includes('removed:Hidden'))
    assert.equal(guessImpact(ch), 'ui+copy')
    assert.deepEqual(diffTrees({ before: base(), after: base(), beforeSource: 'rest', afterSource: 'mcp' }), [], 'identical trees → no changes across routes')
  })
  it('lite comparison pairs an edited label as before → after', () => {
    const mk = (textsList: string[]): Parameters<typeof liteCompare>[0] => ({ schemaVersion: 1, frameId: '1', name: 'F', figmaVersion: 'v', source: 'mcp', takenAt: '', hash: 'h', tree: { t: 'FRAME', n: 'F', c: [] }, lite: { t: 'FRAME', texts: textsList, comps: [], sections: [] } })
    const ch = liteCompare(mk(['Orders', 'Preparing']), mk(['Orders', 'Cooking']))
    assert.deepEqual(ch, [{ kind: 'text', path: 'F', before: 'Preparing', after: 'Cooking' }])
  })
  it('flattening disambiguates repeated sibling names', () => {
    const t: NNode = { t: 'FRAME', n: 'Root', c: [{ t: 'TEXT', n: 'Row', text: 'a' }, { t: 'TEXT', n: 'Row', text: 'b' }] }
    assert.deepEqual([...flatten(t).keys()], ['Root', 'Root/Row', 'Root/Row#1'])
  })
})

describe('REST client rate-limit discipline', () => {
  it('honours a short Retry-After then succeeds', async () => {
    let n = 0
    const fetchImpl = (async () => (++n === 1 ? new Response('', { status: 429, headers: { 'retry-after': '1' } }) : new Response('{"ok":1}', { status: 200 }))) as typeof fetch
    const slept: number[] = []
    const c = new FigmaRest('KEY', 'figd_x', { fetchImpl, sleep: async (ms) => { slept.push(ms) } })
    assert.deepEqual(await c.get('/x'), { ok: 1 })
    assert.deepEqual(slept, [1000])
  })
  it('a long Retry-After or a missing token is BLOCKED (→ exit 75), never a hammering loop', async () => {
    const fetchImpl = (async () => new Response('', { status: 429, headers: { 'retry-after': '102700' } })) as typeof fetch
    const c = new FigmaRest('KEY', 'figd_x', { fetchImpl, sleep: async () => undefined })
    await assert.rejects(c.get('/x'), (e: unknown) => e instanceof BlockedError && e.reason === 'rate-limited')
    assert.throws(() => new FigmaRest('KEY', null), (e: unknown) => e instanceof BlockedError && e.reason === 'no-token')
    assert.equal(retryAfterMs('3'), 3000)
  })
})

describe('cli flags', () => {
  it('accepts --k v and --k=v alike; boolean flags never swallow the next word', () => {
    const a = parseFlags(['--app', 'kitchen', '--frames=1:2,3:4', '--force', 'extra', '--skip', 'text-check,visual-check'])
    assert.equal(a.app, 'kitchen')
    assert.deepEqual(a.frames, ['1:2', '3:4'])
    assert.equal(a.force, true)
    assert.deepEqual(a.rest, ['extra'])
    assert.deepEqual([...a.skip], ['text-check', 'visual-check'])
    assert.equal(parseFlags(['--dry-run', '--json']).json, true)
    assert.throws(() => parseFlags(['--nope']), /unknown flag/)
  })
})
