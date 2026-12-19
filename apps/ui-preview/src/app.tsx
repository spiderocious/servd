import { useMemo, useState } from 'react'
import type { StoryModule } from '@ui-src/_preview/story-types'

// ── Auto-discovery (foundation machinery) ──
// The gallery globs @servd/ui at build time, so a component appears here the moment it has
// a *.context.md (nav + docs) and a *.story.tsx (rendered states). No manual registration.
const contextDocs = import.meta.glob('@ui-src/**/*.context.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

const storyModules = import.meta.glob('@ui-src/**/*.story.tsx', { eager: true }) as Record<
  string,
  { default: StoryModule }
>

interface Entry {
  name: string
  kind: string
  status: string
  audience: string[]
  since: string
  docBody: string
  story?: StoryModule
}

// Minimal browser frontmatter reader — just the scalars we show in the nav/header.
function frontmatter(raw: string): { data: Record<string, unknown>; body: string } {
  const m = raw.match(/^---\s*\n([\s\S]*?)\n---\s*(\n[\s\S]*)?$/)
  if (!m) return { data: {}, body: raw }
  const data: Record<string, unknown> = {}
  for (const line of (m[1] ?? '').split('\n')) {
    const km = line.match(/^([A-Za-z0-9_]+):\s*(.+)$/)
    if (!km) continue
    const k = km[1]
    const v = (km[2] ?? '').trim()
    if (!k) continue
    if (v.startsWith('[')) {
      data[k] = v.slice(1, -1).split(',').map((s) => s.trim()).filter(Boolean)
    } else {
      data[k] = v.replace(/^["']|["']$/g, '')
    }
  }
  return { data, body: (m[2] ?? '').replace(/^\n/, '') }
}

function buildEntries(): Entry[] {
  const byName = new Map<string, Entry>()
  for (const raw of Object.values(contextDocs)) {
    const { data, body } = frontmatter(raw)
    const name = String(data.name ?? '')
    if (!name) continue
    byName.set(name, {
      name,
      kind: String(data.kind ?? 'component'),
      status: String(data.status ?? ''),
      audience: Array.isArray(data.audience) ? (data.audience as string[]) : [],
      since: String(data.since ?? ''),
      docBody: body,
    })
  }
  for (const mod of Object.values(storyModules)) {
    const s = mod.default
    const e = byName.get(s.name)
    if (e) e.story = s
  }
  return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name))
}

export function Gallery() {
  const entries = useMemo(buildEntries, [])
  const [active, setActive] = useState(entries[0]?.name ?? '')
  const current = entries.find((e) => e.name === active)

  const groups = useMemo(() => {
    const g: Record<string, Entry[]> = {}
    for (const e of entries) (g[e.kind] ??= []).push(e)
    return g
  }, [entries])

  function toggleTheme() {
    const el = document.documentElement
    el.dataset.theme = el.dataset.theme === 'dark' ? 'light' : 'dark'
  }

  return (
    <div className="dsp-shell">
      <nav className="dsp-nav">
        <h1>Servd Design System</h1>
        <div className="dsp-theme-toggle">
          <button onClick={toggleTheme}>◐ Toggle theme</button>
        </div>
        {Object.keys(groups).length === 0 && <p className="dsp-empty" style={{ margin: 8 }}>No components yet.</p>}
        {Object.entries(groups).map(([kind, items]) => (
          <div key={kind}>
            <div className="group">{kind}</div>
            {items.map((e) => (
              <button key={e.name} aria-current={e.name === active} onClick={() => setActive(e.name)}>
                {e.name}
              </button>
            ))}
          </div>
        ))}
      </nav>

      <main className="dsp-main">
        {!current && <p className="dsp-empty">Select a component.</p>}
        {current && (
          <>
            <h2 className="dsp-title">{current.name}</h2>
            <p className="dsp-meta">
              {current.kind} · {current.status} · since {current.since}
              {current.audience.length > 0 && ` · ${current.audience.join(', ')}`}
            </p>

            {current.story ? (
              current.story.states.map((st) => (
                <section key={st.label} className="dsp-state">
                  <div className="dsp-state-label">{st.label}</div>
                  <div className="dsp-state-canvas">{st.render()}</div>
                </section>
              ))
            ) : (
              <p className="dsp-empty">No story yet — add a {current.name}.story.tsx to render its states.</p>
            )}

            <div className="dsp-doc">{current.docBody.trim()}</div>
          </>
        )}
      </main>
    </div>
  )
}
