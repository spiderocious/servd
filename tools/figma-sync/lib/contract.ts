/** The contract files (sprint 018 §4). Script and MCP routes both write exactly these shapes. */

export type Source = 'rest' | 'mcp'
export type Breakpoint = 'desktop' | 'tablet' | 'mobile'
export type Theme = 'light' | 'dark'
export type FrameKind = 'screen' | 'note' | 'fragment' | 'guide' | 'component' | 'other'

export interface Config {
  schemaVersion: 1
  fileKey: string
  /** Pages that are mapped + diffed. Pages not listed are recorded in the inventory but never fetched deeply. */
  pages: Array<{ id: string; name: string; app: string | null; role: 'screens' | 'components' | 'tokens' | 'email' }>
  /** Frames per REST `nodes` call when snapshotting. Smaller = more calls, less memory. */
  batchSize: number
  /** App → dir under web/apps + base path the checks open. */
  apps: Record<string, { dir: string; basePath: string }>
}

export interface ParsedName {
  feature: string
  state: string[]
  breakpoint: Breakpoint
  theme: Theme
}

export interface InventoryFrame {
  id: string
  name: string
  pageId: string
  sectionPath: string[]
  kind: FrameKind
  parsed: ParsedName
  size: [number, number]
  /** Filled by `snapshot` (needs the subtree). */
  hash?: string
  sections?: string[]
  componentIds?: string[]
  textCount?: number
  /** True while only a lite snapshot exists for this frame. */
  lite?: boolean
  source: Source
}

export interface Inventory {
  schemaVersion: 1
  fileKey: string
  figmaVersion: string
  lastModified: string
  generatedAt: string
  source: Source
  pages: Array<{ id: string; name: string; inScope: boolean; frameCount: number }>
  frames: InventoryFrame[]
  /** Frames whose name didn't follow `Feature · State · Breakpoint` (visible, not dropped). */
  unparsed: string[]
}

/** One node in a normalized snapshot (§6.4). Short keys keep snapshots small. */
export interface NNode {
  t: string
  n: string
  w?: number
  h?: number
  text?: string
  font?: Record<string, string | number>
  fills?: string[]
  strokes?: string[]
  sw?: number
  r?: number | number[]
  op?: number
  vis?: false
  fx?: string[]
  layout?: Record<string, string | number>
  comp?: { id: string; props?: Record<string, string> }
  /** Overridden layers of a (non-root) instance, each with its path `p` relative to the instance. */
  ov?: Array<NNode & { p: string }>
  c?: NNode[]
}

/** A lite snapshot (cheap baseline): the full hash, but only texts + top-level sections + components. */
export interface LiteSnapshot {
  w?: number
  h?: number
  t: string
  texts: string[]
  comps: string[]
  sections: Array<{ t: string; n: string; w?: number; h?: number; vis?: false }>
}

export interface Snapshot {
  schemaVersion: 1
  frameId: string
  name: string
  figmaVersion: string
  source: Source
  takenAt: string
  /** Always the hash of the FULL normalized tree, lite or not — so lite and full snapshots compare. */
  hash: string
  /** Full tree; for a lite snapshot, just the root + its direct children (shallow). */
  tree: NNode
  lite?: LiteSnapshot
}

export interface ComponentMeta {
  id: string
  key: string
  name: string
  setName?: string
}

export interface ScreenRule {
  key: string
  app: string
  file: string
  route?: string
  /** Page name the frames live on. */
  page: string | string[]
  /** Regexes over the frame name (breakpoint/theme stripped). First rule to match wins. */
  match: string[]
  /** Optional per-state reproduction recipes for the checks (§7.3). Key = state slug or "*". */
  reproduce?: Record<string, Reproduce>
  /** Pinned section → file links (regex over the Figma section name → path under web/). Beat auto-matching. */
  parts?: Record<string, string>
  notes?: string
}

export interface Reproduce {
  path?: string
  steps?: Array<{ click?: string; fill?: [string, string]; wait?: number }>
  manual?: string
}

export interface MappingRules {
  schemaVersion: 1
  screens: ScreenRule[]
  /** Screens in code that intentionally have no Figma design. */
  noDesign: Array<{ file: string; reason: string }>
  /** Frames to ignore entirely (regex over frame name). */
  ignoreFrames: string[]
  /** Figma component name (regex) → @servd/ui component name. */
  components: Array<{ match: string; ui: string }>
  /** Per-frame corrections when a frame's name can't say it (e.g. two frames both named
   * "Customer · Welcome · Web", one of them dark). Keyed by frame id. */
  frameOverrides?: Record<string, { theme?: 'light' | 'dark'; breakpoint?: 'desktop' | 'tablet' | 'mobile'; state?: string }>
}

export interface ManifestScreen {
  key: string
  app: string
  file: string
  route?: string
  status: 'mapped' | 'no-design' | 'no-code' | 'missing-file'
  frames: Array<{ id: string; name: string; state: string; breakpoint: Breakpoint; theme: Theme }>
  parts: Array<{ figmaName: string; file: string | null }>
  reproduce: Record<string, Reproduce>
  notes?: string
}

export interface Manifest {
  schemaVersion: 1
  fileKey: string
  figmaVersion: string
  generatedAt: string
  screens: ManifestScreen[]
  components: Array<{ figmaId: string; figmaKey: string; figmaName: string; ui: string | null; uses: number; status: 'mapped' | 'unmapped' }>
  unmatched: { framesWithoutCode: Array<{ id: string; name: string; page: string }>; codeWithoutFrames: string[] }
  stats: Record<string, number>
}

export type ChangeKind = 'text' | 'colour' | 'typography' | 'layout' | 'component' | 'visibility' | 'added' | 'removed' | 'other'
export type Impact = 'ui-only' | 'ui+copy' | 'needs-backend?' | 'new-screen' | 'new-state' | 'removed'

export interface FrameChange {
  frameId: string
  frameName: string
  page: string
  screenKey: string | null
  files: string[]
  status: 'changed' | 'new' | 'removed' | 'rebuilt'
  rebuiltFrom?: string
  impact: Impact
  changes: Array<{ kind: ChangeKind; path: string; before?: string; after?: string }>
  truncated?: number
}

export interface LedgerItem {
  id: string
  figmaVersion: string
  reportedIn: string
  frameId: string
  frameName: string
  screenKey: string | null
  impact: Impact
  summary: string
  status: 'open' | 'applied' | 'wont-fix' | 'needs-design'
  note?: string
}

/** A rule's page(s) include this page name. */
export const onPage = (rulePage: string | string[] | undefined, page: string): boolean =>
  Array.isArray(rulePage) ? rulePage.includes(page) : rulePage === page
