// @servd/icons — generator
// ---------------------------------------------------------------------------
// Reads the designer's Streamline icon export (a directory of .svg files) and
// emits the package's `src/`: one tree-shakeable React component per icon, a
// barrel, and a keyword manifest for discovery.
//
// Usage:
//   node packages/icons/scripts/generate.mjs <extracted-dump-dir>
//
// <extracted-dump-dir> is a FRESH directory into which dump.zip was extracted
// (strip __MACOSX/ and ._* first). It should contain the `Streamline icons/`
// folder of .svg files. Paths are passed as arguments; this script only reads
// and rewrites SVG text — it never executes it.
//
// Why a direct transform instead of SVGR+SVGO:
//   The export is extremely uniform — every file is viewBox="0 0 16 16", the
//   only colors are a single fill/stroke hex (#292A2E), and the whole element
//   vocabulary is {svg,path,rect,g,defs,clipPath} with 12 attributes. A small
//   deterministic rewrite is more auditable than SVGO's aggressive presets
//   (which can silently drop fill-rule / strip paths) and adds ZERO runtime or
//   transitive dependencies — nothing to trip the workspace's 7-day dep-age
//   gate (.npmrc minimum-release-age), and the package regenerates with no
//   install. If a future export introduces gradients, <style>, masks, or
//   multi-color art, revisit this and reach for SVGR. (Flagged to the
//   principal UI engineer in BUILD-LOG.md.)
// ---------------------------------------------------------------------------

import { readFileSync, writeFileSync, readdirSync, rmSync, mkdirSync, existsSync } from 'node:fs'
import { join, basename, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PKG_ROOT = join(__dirname, '..')
const SRC_DIR = join(PKG_ROOT, 'src')
const ICONS_DIR = join(SRC_DIR, 'icons')

const BRAND_HEX = /#292A2E/gi // the single literal color the export ships

// ── 1. Resolve input ──────────────────────────────────────────────────────
const inputArg = process.argv[2]
if (!inputArg) {
  console.error('usage: node generate.mjs <extracted-dump-dir>')
  process.exit(1)
}
// The export nests files under "Streamline icons/"; accept either the parent
// or that folder directly.
function findSvgDir(root) {
  if (!existsSync(root)) throw new Error(`input dir not found: ${root}`)
  const hasSvgs = readdirSync(root).some((f) => f.endsWith('.svg'))
  if (hasSvgs) return root
  const nested = join(root, 'Streamline icons')
  if (existsSync(nested)) return nested
  throw new Error(`no .svg files in ${root} (and no "Streamline icons/" subdir)`)
}
const svgDir = findSvgDir(inputArg)

// ── 2. Parse each filename into {category, subgroup, leaf, style} ──────────
// Standard:  "Property 1=<Category>, Property 2=<leaf>.svg"
// 3-axis:    "Property 1=<Category>, Property 2=<Subgroup>, Property 3=<leaf>.svg"
// Oddball:   "Property 1=<Something>.svg"  (no comma — the value IS the name)
function parseName(file) {
  const stem = basename(file, '.svg')
  const parts = stem.split(/,\s*/).map((p) => {
    const eq = p.indexOf('=')
    return eq === -1 ? p.trim() : p.slice(eq + 1).trim()
  })
  if (parts.length === 1) {
    // Oddball: "User-Multiple-Group--Streamline-Sharp" → leaf, category "Others".
    const leaf = parts[0].replace(/--Streamline-Sharp.*$/i, '').trim()
    return { category: 'Others', subgroup: null, leaf, oddball: true }
  }
  const category = parts[0]
  const leaf = parts[parts.length - 1]
  const subgroup = parts.length >= 3 ? parts[1] : null
  return { category, subgroup, leaf, oddball: false }
}

// kebab / Title-Case leaf → PascalCase component name.
// "restaurant-line" → "RestaurantLine"; "Add-Large-Line" → "AddLargeLine";
// "home-8-fill" → "Home8Fill"; "menu-fold-2-line" → "MenuFold2Line".
function toPascal(leaf) {
  const tokens = leaf
    .replace(/[^a-zA-Z0-9]+/g, ' ') // split on any non-alphanumeric
    .trim()
    .split(/\s+/)
  let name = tokens
    .map((t) => t.charAt(0).toUpperCase() + t.slice(1))
    .join('')
  // A JS identifier cannot start with a digit — prefix if needed (rare).
  if (/^[0-9]/.test(name)) name = `Icon${name}`
  return name
}

// Style axis is encoded in the leaf's trailing -line / -fill.
function styleOf(leaf) {
  if (/line$/i.test(leaf)) return 'line'
  if (/fill$/i.test(leaf)) return 'fill'
  return 'none' // some 3-axis System icons have no style suffix
}

// ── 3. The SVG → JSX body transform ────────────────────────────────────────
// Deterministic string rewrite over the known, uniform vocabulary.
function transform(raw, idPrefix) {
  let s = raw.trim()

  // Drop the XML prolog / comments / <desc> / <title> if any (export has none,
  // but be safe).
  s = s
    .replace(/<\?xml[^>]*\?>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<desc[\s\S]*?<\/desc>/g, '')
    .replace(/<title[\s\S]*?<\/title>/g, '')
    .trim()

  // The single literal color → currentColor, for BOTH fill and stroke.
  // fill="none" has no hex so it is untouched by design.
  s = s.replace(BRAND_HEX, 'currentColor')

  // Namespace every id and its url(#id) reference so two icons can't collide
  // when rendered on one page (gallery / an app using many icons).
  s = s.replace(/\bid="([^"]+)"/g, (_m, id) => `id="${idPrefix}__${id}"`)
  s = s.replace(/url\(#([^)]+)\)/g, (_m, id) => `url(#${idPrefix}__${id})`)

  // Strip the root <svg ...> open tag entirely; we re-emit our own in the JSX
  // template. Capture only the inner body + closing tag handled below.
  const openMatch = s.match(/<svg\b[^>]*>/i)
  if (!openMatch) throw new Error('no <svg> root')
  const inner = s.slice(openMatch.index + openMatch[0].length).replace(/<\/svg>\s*$/i, '').trim()

  // Convert hyphenated SVG attributes to JSX camelCase on the inner markup.
  let body = inner
    .replace(/\bfill-rule=/g, 'fillRule=')
    .replace(/\bclip-rule=/g, 'clipRule=')
    .replace(/\bclip-path=/g, 'clipPath=')
    .replace(/\bstroke-width=/g, 'strokeWidth=')
    .replace(/\bstroke-linecap=/g, 'strokeLinecap=')
    .replace(/\bstroke-linejoin=/g, 'strokeLinejoin=')
    .replace(/\bstroke-miterlimit=/g, 'strokeMiterlimit=')
    .replace(/\bstroke-dasharray=/g, 'strokeDasharray=')

  // Self-close void-ish elements that the export leaves open with a trailing /.
  // (path/rect already come self-closed in this export; nothing to do.)

  // Re-indent inner lines for readability.
  body = body
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => '      ' + l)
    .join('\n')

  return body
}

function componentSource(componentName, viewBox, body) {
  return `import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ${componentName}({ size = 16, ...props }: Readonly<IconProps>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="${viewBox}"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
${body}
    </svg>
  )
}
`
}

// ── 4. Walk the export, build components, de-dupe collisions ───────────────
const files = readdirSync(svgDir)
  .filter((f) => f.endsWith('.svg'))
  .sort()

/** name(Pascal) -> { componentName, file, category, subgroup, style, source(raw svg body hash) } */
const chosen = new Map()
const collisions = [] // { name, keptFile, droppedFile, identical }
const oddballs = []
let total = 0

// cheap content fingerprint (ignore ids/whitespace so same-art dupes collapse)
function fingerprint(raw) {
  return raw
    .replace(/\s+/g, '')
    .replace(/id="[^"]*"/g, '')
    .replace(/url\(#[^)]*\)/g, 'url()')
}

for (const file of files) {
  total++
  const meta = parseName(file)
  if (meta.oddball) oddballs.push({ file, leaf: meta.leaf })

  let name = toPascal(meta.leaf)
  const raw = readFileSync(join(svgDir, file), 'utf8')
  const viewBox = (raw.match(/viewBox="([^"]+)"/) || [, '0 0 16 16'])[1]
  const fp = fingerprint(raw)

  if (chosen.has(name)) {
    const prev = chosen.get(name)
    if (prev.fp === fp) {
      // identical art in two categories → de-dupe, keep the first.
      collisions.push({ name, keptFile: prev.file, droppedFile: file, identical: true })
      continue
    }
    // Same leaf name, different art → suffix the NEW one with its category.
    const suffixed = name + toPascal(meta.category)
    collisions.push({ name, keptFile: prev.file, droppedFile: file, identical: false, renamedTo: suffixed })
    name = suffixed
    // (extremely unlikely to collide again; if it does, append an index)
    let i = 2
    let candidate = name
    while (chosen.has(candidate)) candidate = name + i++
    name = candidate
  }

  chosen.set(name, {
    componentName: name,
    file,
    fileBase: basename(file, '.svg'),
    category: meta.category,
    subgroup: meta.subgroup,
    style: styleOf(meta.leaf),
    leaf: meta.leaf,
    viewBox,
    raw,
    fp,
  })
}

// ── 5. Emit src/icons/*.tsx, barrel, meta ──────────────────────────────────
rmSync(ICONS_DIR, { recursive: true, force: true })
mkdirSync(ICONS_DIR, { recursive: true })

const entries = [...chosen.values()].sort((a, b) => a.componentName.localeCompare(b.componentName))

for (const e of entries) {
  const idPrefix = e.componentName.toLowerCase()
  const body = transform(e.raw, idPrefix)
  const fileName = e.componentName // one file per component, PascalCase.tsx
  writeFileSync(join(ICONS_DIR, `${fileName}.tsx`), componentSource(e.componentName, e.viewBox, body))
}

// Barrel: re-export every component + the shared IconProps type.
const barrel = [
  '// GENERATED by scripts/generate.mjs — do not edit by hand.',
  "// Regenerate: node packages/icons/scripts/generate.mjs <extracted-dump-dir>",
  '',
  "export type { IconProps } from './icons/" + entries[0].componentName + "'",
  '',
  ...entries.map((e) => `export { ${e.componentName} } from './icons/${e.componentName}'`),
  '',
].join('\n')
writeFileSync(join(SRC_DIR, 'index.ts'), barrel)

// Manifest for discovery (keyword search by the screen-port agent / gallery).
const manifest = entries.map((e) => {
  const keywords = Array.from(
    new Set(
      [
        ...e.leaf.replace(/[^a-zA-Z0-9]+/g, ' ').trim().split(/\s+/),
        e.category,
        e.subgroup,
        e.style,
      ]
        .filter(Boolean)
        .map((k) => String(k).toLowerCase()),
    ),
  )
  return {
    name: e.componentName,
    file: e.fileBase,
    category: e.category,
    subgroup: e.subgroup,
    style: e.style,
    keywords,
  }
})

const metaSource = [
  '// GENERATED by scripts/generate.mjs — do not edit by hand.',
  '',
  'export interface IconMeta {',
  '  name: string',
  '  file: string',
  '  category: string',
  '  subgroup: string | null',
  "  style: 'line' | 'fill' | 'none'",
  '  keywords: string[]',
  '}',
  '',
  'export const icons: readonly IconMeta[] = ' + JSON.stringify(manifest, null, 2) + ' as const',
  '',
].join('\n')
writeFileSync(join(SRC_DIR, 'meta.ts'), metaSource)
// Also a plain JSON copy for the standalone gallery / CLI to read without TS.
writeFileSync(join(SRC_DIR, 'meta.json'), JSON.stringify(manifest, null, 2))

// ── 6. Report ───────────────────────────────────────────────────────────────
const byCategory = {}
for (const e of entries) byCategory[e.category] = (byCategory[e.category] || 0) + 1

console.log('— @servd/icons generation —')
console.log('input files      :', total)
console.log('components out   :', entries.length)
console.log('de-duped (same)  :', collisions.filter((c) => c.identical).length)
console.log('renamed (diff)   :', collisions.filter((c) => !c.identical).length)
console.log('oddballs handled :', oddballs.length, oddballs.map((o) => o.leaf).join(', '))
console.log('by category      :', JSON.stringify(byCategory))
if (collisions.length) {
  console.log('\ncollisions:')
  for (const c of collisions) {
    console.log(
      '  ' + c.name,
      c.identical ? `(dup, dropped ${c.droppedFile})` : `(diff art → ${c.renamedTo}; from ${c.droppedFile})`,
    )
  }
}

// Emit a machine-readable collision/report sidecar for the build log.
writeFileSync(
  join(PKG_ROOT, 'scripts', 'last-run.json'),
  JSON.stringify({ total, out: entries.length, collisions, oddballs, byCategory }, null, 2),
)
