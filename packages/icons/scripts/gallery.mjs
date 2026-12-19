// @servd/icons — standalone preview gallery generator
// ---------------------------------------------------------------------------
// Emits packages/icons/gallery/icons.html: every icon rendered (inline, as its
// real SVG with currentColor), grouped by category, with a live filter box, a
// size control, and a LIGHT/DARK toggle driven by [data-theme] against the
// real design tokens (packages/ui/src/tokens/tokens.css). It also pins a few
// icons inside a `text-brand` swatch so "inherits currentColor" is DEMONSTRATED,
// not asserted.
//
// This is the v1 discovery surface (RFC §7). Wiring into apps/ui-preview is a
// heavier lift (it auto-discovers *.context.md + *.story.tsx, which 2,936
// icons shouldn't each carry); a standalone gallery is the documented, flagged
// choice. Open: packages/icons/gallery/icons.html
//
// Usage: node packages/icons/scripts/gallery.mjs
// (Reads the already-generated src/icons/*.tsx + src/meta.json — run generate.mjs first.)
// ---------------------------------------------------------------------------

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PKG_ROOT = join(__dirname, '..')
const SRC_DIR = join(PKG_ROOT, 'src')
const TOKENS = join(PKG_ROOT, '..', 'ui', 'src', 'tokens', 'tokens.css')

const manifest = JSON.parse(readFileSync(join(SRC_DIR, 'meta.json'), 'utf8'))
const tokensCss = readFileSync(TOKENS, 'utf8')

// Pull the inner <svg> body back out of each generated component so the gallery
// renders the real art. We re-read the .tsx and recover the JSX children +
// viewBox, then make it HTML-valid (lowercase the JSX camelCase attrs back).
function svgFromComponent(name) {
  const src = readFileSync(join(SRC_DIR, 'icons', `${name}.tsx`), 'utf8')
  const viewBox = (src.match(/viewBox="([^"]+)"/) || [, '0 0 16 16'])[1]
  // body is between the opening <svg ...> (ends at `>`) after the props spread,
  // and the closing </svg>.
  const bodyMatch = src.match(/{\.\.\.props}\s*\/?>\s*([\s\S]*?)<\/svg>/)
  let body = bodyMatch ? bodyMatch[1].trim() : ''
  // JSX → HTML attribute names.
  body = body
    .replace(/\bfillRule=/g, 'fill-rule=')
    .replace(/\bclipRule=/g, 'clip-rule=')
    .replace(/\bclipPath=/g, 'clip-path=')
    .replace(/\bstrokeWidth=/g, 'stroke-width=')
    .replace(/\bstrokeLinecap=/g, 'stroke-linecap=')
    .replace(/\bstrokeLinejoin=/g, 'stroke-linejoin=')
  return `<svg viewBox="${viewBox}" width="20" height="20" fill="none" aria-hidden="true">${body}</svg>`
}

const byCategory = {}
for (const m of manifest) (byCategory[m.category] ||= []).push(m)
const categories = Object.keys(byCategory).sort()

const cards = manifest
  .map((m) => {
    const svg = svgFromComponent(m.name)
    const kw = m.keywords.join(' ')
    return `<figure class="cell" data-name="${m.name.toLowerCase()}" data-kw="${kw}" data-cat="${m.category}" data-style="${m.style}" title="${m.name}">
      <span class="glyph">${svg}</span>
      <figcaption>${m.name}</figcaption>
    </figure>`
  })
  .join('\n')

// A few recognizable names to pin in the brand swatch (fall back to first N).
const demoNames = ['RestaurantLine', 'ArrowUpLongLine', 'ShoppingBag5Fill', 'Home8Fill', 'AB']
const demo = demoNames
  .filter((n) => manifest.some((m) => m.name === n))
  .slice(0, 5)
const demoSet = demo.length ? demo : manifest.slice(0, 5).map((m) => m.name)
const demoSvgs = demoSet.map((n) => `<span class="glyph" title="${n}">${svgFromComponent(n)}</span>`).join('')

const html = `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>@servd/icons — ${manifest.length} icons</title>
<style>
/* The real design tokens — themeability is proved against the design truth. */
${tokensCss}

* { box-sizing: border-box; }
body {
  margin: 0;
  font: 14px/1.4 ui-sans-serif, system-ui, -apple-system, sans-serif;
  background: var(--color-page-bg);
  color: var(--color-text-primary);
}
header {
  position: sticky; top: 0; z-index: 10;
  background: var(--color-panel-bg);
  border-bottom: 1px solid var(--color-border-subtle);
  padding: 14px 20px;
  display: flex; flex-wrap: wrap; gap: 12px; align-items: center;
}
header h1 { font-size: 15px; margin: 0; font-weight: 650; }
header .count { color: var(--color-text-muted); font-weight: 400; }
input[type="search"] {
  flex: 1 1 260px; min-width: 200px;
  padding: 8px 12px; border-radius: 8px;
  border: 1px solid var(--color-border-strong);
  background: var(--color-page-bg); color: var(--color-text-primary);
  font-size: 14px;
}
select, button {
  padding: 8px 12px; border-radius: 8px;
  border: 1px solid var(--color-border-strong);
  background: var(--color-page-bg); color: var(--color-text-primary);
  font-size: 13px; cursor: pointer;
}
.demo {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 20px; border-bottom: 1px solid var(--color-border-subtle);
  color: var(--color-text-muted); font-size: 12px;
}
.demo .brand { color: var(--color-brand-primary); display: inline-flex; gap: 10px; }
.demo .muted { color: var(--color-text-muted); display: inline-flex; gap: 10px; }
.demo .glyph { width: 24px; height: 24px; display: inline-grid; place-items: center; }
.demo .glyph svg { width: 24px; height: 24px; }
main { padding: 8px 20px 60px; }
section > h2 {
  font-size: 12px; text-transform: uppercase; letter-spacing: .06em;
  color: var(--color-text-muted); margin: 24px 0 8px;
}
.grid {
  display: grid; gap: 6px;
  grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
}
.cell {
  margin: 0; padding: 12px 6px 8px;
  border: 1px solid var(--color-border-subtle); border-radius: 10px;
  background: var(--color-panel-bg);
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  text-align: center; overflow: hidden;
}
.cell .glyph { color: var(--color-text-primary); display: inline-grid; place-items: center; }
.cell:hover .glyph { color: var(--color-brand-primary); }  /* currentColor in action */
.cell figcaption {
  font-size: 10px; color: var(--color-text-muted);
  word-break: break-word; line-height: 1.2;
}
.cell[hidden] { display: none; }
section[hidden] { display: none; }
.empty { color: var(--color-text-muted); padding: 40px; text-align: center; }
</style>
</head>
<body>
<header>
  <h1>@servd/icons <span class="count">· ${manifest.length} icons · ${categories.length} categories</span></h1>
  <input type="search" id="q" placeholder="Filter by name, keyword, or category…" autocomplete="off" />
  <select id="style">
    <option value="">all styles</option>
    <option value="line">line</option>
    <option value="fill">fill</option>
    <option value="none">no-style</option>
  </select>
  <button id="theme">◐ dark</button>
</header>

<div class="demo">
  <span>Themeability (currentColor):</span>
  <span class="brand">text-brand → ${demoSvgs}</span>
  <span class="muted">text-muted → ${demoSvgs}</span>
  <span>— toggle dark to see them re-theme. Hover any cell below.</span>
</div>

<main id="main">
${categories
  .map(
    (cat) => `<section data-cat="${cat}">
  <h2>${cat} <span class="count" style="color:var(--color-text-muted)">(${byCategory[cat].length})</span></h2>
  <div class="grid">
${byCategory[cat].map((m) => {
  const svg = svgFromComponent(m.name)
  return `    <figure class="cell" data-name="${m.name.toLowerCase()}" data-kw="${m.keywords.join(' ')}" data-style="${m.style}" title="${m.name}"><span class="glyph">${svg}</span><figcaption>${m.name}</figcaption></figure>`
}).join('\n')}
  </div>
</section>`,
  )
  .join('\n')}
<div class="empty" id="empty" hidden>No icons match.</div>
</main>

<script>
  const q = document.getElementById('q')
  const styleSel = document.getElementById('style')
  const sections = [...document.querySelectorAll('section')]
  const empty = document.getElementById('empty')
  function apply() {
    const term = q.value.trim().toLowerCase()
    const style = styleSel.value
    let anyVisible = false
    for (const sec of sections) {
      let secVisible = false
      for (const cell of sec.querySelectorAll('.cell')) {
        const hay = cell.dataset.name + ' ' + cell.dataset.kw
        const matchTerm = !term || hay.includes(term)
        const matchStyle = !style || cell.dataset.style === style
        const show = matchTerm && matchStyle
        cell.hidden = !show
        if (show) secVisible = true
      }
      sec.hidden = !secVisible
      if (secVisible) anyVisible = true
    }
    empty.hidden = anyVisible
  }
  q.addEventListener('input', apply)
  styleSel.addEventListener('change', apply)
  document.getElementById('theme').addEventListener('click', (e) => {
    const root = document.documentElement
    const dark = root.getAttribute('data-theme') === 'dark'
    root.setAttribute('data-theme', dark ? 'light' : 'dark')
    e.target.textContent = dark ? '◐ dark' : '◑ light'
  })
</script>
</body>
</html>
`

mkdirSync(join(PKG_ROOT, 'gallery'), { recursive: true })
writeFileSync(join(PKG_ROOT, 'gallery', 'icons.html'), html)
console.log('gallery → packages/icons/gallery/icons.html (' + manifest.length + ' icons, ' + categories.length + ' categories)')
