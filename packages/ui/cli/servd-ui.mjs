#!/usr/bin/env node
/*
 * servd ui — the design-system context CLI.
 *
 * Reads every component's `*.context.md` frontmatter (NEVER the component source) and answers
 * questions about the library. Agents call `servd ui show <Name> --json` to learn a component's
 * props/states/tokens without reading code or burning context on a 200-line file.
 *
 *   servd ui list                     all components (name, kind, status, audience, since)
 *   servd ui list --json              the same, as JSON
 *   servd ui show <Name>              one component's context.md (frontmatter table + body)
 *   servd ui show <Name> --json       one component's frontmatter as JSON  ← the agent contract
 *   servd ui find --token <--x>       components that use a token
 *   servd ui find --audience <app>    components a given app uses
 *   servd ui find --kind <kind>       components of a kind (primitive|layout|component)
 *   servd ui check                    validate every context.md (CI gate); exit 1 on any error
 *
 * Zero runtime deps: a minimal YAML-ish frontmatter parser is inlined so the CLI works before
 * `pnpm install`. The parser handles the subset our template uses (scalars, [inline arrays],
 * and `- { key: val, … }` list-of-objects).
 */

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, dirname, basename } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const UI_SRC = join(HERE, '..', 'src')

// ── tiny frontmatter + value parser ─────────────────────────────────────────
function parseScalar(raw) {
  const s = raw.trim()
  if (s === '') return ''
  if (s === 'true') return true
  if (s === 'false') return false
  if (s === 'null' || s === '~') return null
  if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s)
  // strip wrapping quotes
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1)
  }
  return s
}

function parseInlineArray(raw) {
  // [a, b, c]  — items are scalars
  const inner = raw.trim().slice(1, -1).trim()
  if (inner === '') return []
  return splitTopLevel(inner, ',').map((x) => parseScalar(x))
}

function parseInlineObject(raw) {
  // { name: x, type: "a | b", default: 1 }
  const inner = raw.trim().slice(1, -1).trim()
  const obj = {}
  for (const pair of splitTopLevel(inner, ',')) {
    const i = pair.indexOf(':')
    if (i === -1) continue
    const k = pair.slice(0, i).trim()
    obj[k] = parseScalar(pair.slice(i + 1))
  }
  return obj
}

// split on `sep` but not inside quotes or brackets
function splitTopLevel(str, sep) {
  const out = []
  let depth = 0
  let quote = null
  let cur = ''
  for (const ch of str) {
    if (quote) {
      if (ch === quote) quote = null
      cur += ch
      continue
    }
    if (ch === '"' || ch === "'") { quote = ch; cur += ch; continue }
    if (ch === '[' || ch === '{') { depth++; cur += ch; continue }
    if (ch === ']' || ch === '}') { depth--; cur += ch; continue }
    if (ch === sep && depth === 0) { out.push(cur); cur = ''; continue }
    cur += ch
  }
  if (cur.trim() !== '') out.push(cur)
  return out
}

function parseFrontmatter(text) {
  const m = text.match(/^---\s*\n([\s\S]*?)\n---\s*(\n[\s\S]*)?$/)
  if (!m) return { data: null, body: text }
  const body = (m[2] || '').replace(/^\n/, '')
  const lines = m[1].split('\n')
  const data = {}
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (line.trim() === '' || line.trim().startsWith('#')) { i++; continue }
    const km = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/)
    if (!km) { i++; continue }
    const key = km[1]
    const rest = km[2]
    if (rest.trim() === '') {
      // block: either a `- ` list or a nested map; we only need the `- ` list-of-objects case
      const items = []
      i++
      while (i < lines.length && /^\s*-\s*/.test(lines[i])) {
        const itemRaw = lines[i].replace(/^\s*-\s*/, '').trim()
        if (itemRaw.startsWith('{')) items.push(parseInlineObject(itemRaw))
        else items.push(parseScalar(itemRaw))
        i++
      }
      data[key] = items
      continue
    }
    const t = rest.trim()
    if (t.startsWith('[')) data[key] = parseInlineArray(t)
    else if (t.startsWith('{')) data[key] = parseInlineObject(t)
    else data[key] = parseScalar(t)
    i++
  }
  return { data, body }
}

// ── load all context docs ────────────────────────────────────────────────────
function walk(dir, out = []) {
  let entries
  try { entries = readdirSync(dir) } catch { return out }
  for (const name of entries) {
    const full = join(dir, name)
    const st = statSync(full)
    if (st.isDirectory()) {
      if (name === '_templates' || name === 'node_modules' || name === 'dist') continue
      walk(full, out)
    } else if (name.endsWith('.context.md')) {
      out.push(full)
    }
  }
  return out
}

function loadComponents() {
  const files = walk(UI_SRC)
  const comps = []
  for (const file of files) {
    const text = readFileSync(file, 'utf8')
    const { data, body } = parseFrontmatter(text)
    comps.push({ file, data: data || {}, body })
  }
  comps.sort((a, b) => String(a.data.name).localeCompare(String(b.data.name)))
  return comps
}

// ── commands ──────────────────────────────────────────────────────────────────
function cmdList(json) {
  const comps = loadComponents()
  if (json) {
    print(JSON.stringify(comps.map((c) => pick(c.data, ['name', 'kind', 'status', 'audience', 'since'])), null, 2))
    return
  }
  if (comps.length === 0) {
    print('No components yet. (The foundation ships Button; the library is built by RFC #2.)')
    return
  }
  const rows = comps.map((c) => [
    str(c.data.name),
    str(c.data.kind),
    str(c.data.status),
    Array.isArray(c.data.audience) ? c.data.audience.join('/') : str(c.data.audience),
    str(c.data.since),
  ])
  printTable(['Name', 'Kind', 'Status', 'Audience', 'Since'], rows)
}

function cmdShow(name, json) {
  const comps = loadComponents()
  const c = comps.find((x) => eqName(x.data.name, name))
  if (!c) { fail(`No component named "${name}". Try: servd ui list`) }
  if (json) { print(JSON.stringify(c.data, null, 2)); return }
  print(`\n${bold(str(c.data.name))}  (${str(c.data.kind)} · ${str(c.data.status)} · since ${str(c.data.since)})`)
  print(`audience: ${Array.isArray(c.data.audience) ? c.data.audience.join(', ') : str(c.data.audience)}`)
  print(`figma: ${str(c.data.figma)}`)
  if (Array.isArray(c.data.props) && c.data.props.length) {
    print('\nprops:')
    printTable(['name', 'type', 'default'], c.data.props.map((p) => [str(p.name), str(p.type), str(p.default)]))
  }
  if (Array.isArray(c.data.states)) print(`\nstates: ${c.data.states.join(', ')}`)
  if (Array.isArray(c.data.tokens)) print(`tokens: ${c.data.tokens.join(', ')}`)
  print('\n' + (c.body || '').trim() + '\n')
}

function cmdFind(flag, value) {
  const comps = loadComponents()
  let hits = []
  if (flag === '--token') hits = comps.filter((c) => (c.data.tokens || []).some((t) => String(t) === value))
  else if (flag === '--audience') hits = comps.filter((c) => (c.data.audience || []).map(String).includes(value))
  else if (flag === '--kind') hits = comps.filter((c) => String(c.data.kind) === value)
  else fail(`Unknown find flag "${flag}". Use --token | --audience | --kind.`)
  if (hits.length === 0) { print('(no matches)'); return }
  for (const c of hits) print(`${str(c.data.name)}  (${str(c.data.kind)})`)
}

function cmdCheck() {
  const comps = loadComponents()
  const errors = []
  const warnings = []
  const required = ['name', 'kind', 'status', 'audience', 'since', 'props', 'states']
  for (const c of comps) {
    const rel = c.file.replace(UI_SRC + '/', '')
    if (!c.data || Object.keys(c.data).length === 0) { errors.push(`${rel}: frontmatter missing or unparseable`); continue }
    for (const key of required) {
      if (!(key in c.data)) errors.push(`${rel}: missing required key "${key}"`)
    }
    if (c.data.props && !Array.isArray(c.data.props)) errors.push(`${rel}: "props" must be a list`)
    if (Array.isArray(c.data.props)) {
      c.data.props.forEach((p, i) => { if (!p || !p.name) errors.push(`${rel}: props[${i}] has no "name"`) })
    }
    if (!c.data.figma || c.data.figma === 'TBD') warnings.push(`${rel}: figma is TBD (sprint 006 reconciles)`)
  }
  for (const w of warnings) print(`⚠  ${w}`)
  if (errors.length) {
    for (const e of errors) print(`✗  ${e}`)
    fail(`\nservd ui check: ${errors.length} error(s), ${comps.length} component(s).`)
  }
  print(`✓ servd ui check: ${comps.length} component(s) valid${warnings.length ? `, ${warnings.length} warning(s)` : ''}.`)
}

// ── helpers ────────────────────────────────────────────────────────────────────
const isTTY = process.stdout.isTTY
const bold = (s) => (isTTY ? `\x1b[1m${s}\x1b[0m` : s)
function print(s) { process.stdout.write(s + '\n') }
function fail(msg) { process.stderr.write(msg + '\n'); process.exit(1) }
function str(v) { return v === undefined || v === null ? '—' : String(v) }
function pick(obj, keys) { const o = {}; for (const k of keys) o[k] = obj[k]; return o }
function eqName(a, b) { return String(a).toLowerCase() === String(b).toLowerCase() }
function printTable(headers, rows) {
  const widths = headers.map((h, i) => Math.max(h.length, ...rows.map((r) => str(r[i]).length)))
  const fmt = (cells) => cells.map((c, i) => str(c).padEnd(widths[i])).join('  ')
  print(bold(fmt(headers)))
  print(widths.map((w) => '─'.repeat(w)).join('  '))
  for (const r of rows) print(fmt(r))
}

// ── dispatch ────────────────────────────────────────────────────────────────────
// Tolerate a leading "ui" token so both `servd ui <cmd>` (as the docs say) and the bare
// `servd <cmd>` (via the root pnpm script) work.
const argv = process.argv.slice(2)
if (argv[0] === 'ui') argv.shift()
const [cmd, ...args] = argv
const hasJson = args.includes('--json')
switch (cmd) {
  case 'list': cmdList(hasJson); break
  case 'show': {
    const name = args.find((a) => !a.startsWith('--'))
    if (!name) fail('usage: servd ui show <Name> [--json]')
    cmdShow(name, hasJson)
    break
  }
  case 'find': {
    const flag = args.find((a) => a.startsWith('--') && a !== '--json')
    const value = args[args.indexOf(flag) + 1]
    if (!flag || !value) fail('usage: servd ui find --token <--x> | --audience <app> | --kind <kind>')
    cmdFind(flag, value)
    break
  }
  case 'check': cmdCheck(); break
  default:
    print('servd ui — design-system context CLI')
    print('  list [--json]            list all components')
    print('  show <Name> [--json]     show one component (frontmatter + body)')
    print('  find --token <--x>       components using a token')
    print('  find --audience <app>    components a given app uses')
    print('  find --kind <kind>       components of a kind')
    print('  check                    validate every context.md (CI gate)')
    if (cmd && cmd !== 'help' && cmd !== '--help') process.exit(1)
}
