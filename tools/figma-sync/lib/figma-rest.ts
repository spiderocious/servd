import { BlockedError } from './errors.ts'
import { log } from './io.ts'
import { loadToken } from './token.ts'

const API = 'https://api.figma.com/v1'

export interface FigmaVersion {
  id: string
  created_at: string
  label: string | null
  description: string | null
  user?: { handle?: string }
}

/** A raw Figma REST node. Only the fields the tools read are typed; the rest stays `unknown`. */
export interface RawNode {
  id: string
  name: string
  type: string
  visible?: boolean
  children?: RawNode[]
  characters?: string
  style?: Record<string, unknown>
  fills?: unknown[]
  strokes?: unknown[]
  strokeWeight?: number
  cornerRadius?: number
  rectangleCornerRadii?: number[]
  opacity?: number
  effects?: unknown[]
  layoutMode?: string
  layoutWrap?: string
  itemSpacing?: number
  paddingTop?: number
  paddingRight?: number
  paddingBottom?: number
  paddingLeft?: number
  primaryAxisAlignItems?: string
  counterAxisAlignItems?: string
  layoutSizingHorizontal?: string
  layoutSizingVertical?: string
  absoluteBoundingBox?: { x: number; y: number; width: number; height: number } | null
  componentId?: string
  componentProperties?: Record<string, { value: unknown; type: string }>
  overrides?: Array<{ id: string; overriddenFields?: string[] }>
  boundVariables?: Record<string, unknown>
}

export interface RawComponentMeta {
  key: string
  name: string
  componentSetId?: string
  description?: string
}

export interface NodesResponse {
  version: string
  lastModified: string
  nodes: Record<string, {
    document: RawNode
    components?: Record<string, RawComponentMeta>
    componentSets?: Record<string, { key: string; name: string }>
  } | null>
}

export interface ClientOptions {
  /** Longest single Retry-After we'll sit through before declaring the route blocked (ms). */
  maxWaitMs?: number
  /** Attempts per request (429 / 5xx / network). */
  attempts?: number
  /** Per-request timeout (ms). The first full-page pull is ~3 min, so this is generous. */
  timeoutMs?: number
  /** Injected for tests. */
  fetchImpl?: typeof fetch
  sleep?: (ms: number) => Promise<void>
}

/**
 * Figma REST client with the rate-limit discipline from sprint 018 §5: honour Retry-After, back off on
 * 5xx/network errors, and when Figma still won't answer, throw `BlockedError` (→ exit 75) so the
 * command can finish the step through the MCP instead of hammering the API.
 */
export class FigmaRest {
  readonly fileKey: string
  private readonly token: string
  private readonly opts: Required<Omit<ClientOptions, 'fetchImpl' | 'sleep'>>
  private readonly fetchImpl: typeof fetch
  private readonly sleep: (ms: number) => Promise<void>
  calls = 0

  constructor(fileKey: string, token: string | null, options: ClientOptions = {}) {
    if (!token) throw new BlockedError('no-token', 'No FIGMA_TOKEN (env or web/tools/figma-sync/.env).')
    this.fileKey = fileKey
    this.token = token
    this.opts = {
      maxWaitMs: options.maxWaitMs ?? 90_000,
      attempts: options.attempts ?? 4,
      timeoutMs: options.timeoutMs ?? 420_000,
    }
    this.fetchImpl = options.fetchImpl ?? fetch
    this.sleep = options.sleep ?? ((ms) => new Promise((r) => setTimeout(r, ms)))
  }

  static fromEnv(fileKey: string, options: ClientOptions = {}): FigmaRest {
    return new FigmaRest(fileKey, loadToken(), options)
  }

  async get<T>(path: string): Promise<T> {
    let lastReason = 'unknown'
    for (let attempt = 1; attempt <= this.opts.attempts; attempt++) {
      const ctrl = new AbortController()
      const timer = setTimeout(() => ctrl.abort(), this.opts.timeoutMs)
      let res: Response
      try {
        this.calls++
        res = await this.fetchImpl(`${API}${path}`, { headers: { 'X-Figma-Token': this.token }, signal: ctrl.signal })
      } catch (err) {
        clearTimeout(timer)
        lastReason = err instanceof Error && err.name === 'AbortError' ? 'timeout' : `network: ${String(err)}`
        log(`  ! ${lastReason} on ${path.split('?')[0]} (attempt ${attempt}/${this.opts.attempts})`)
        await this.sleep(backoff(attempt))
        continue
      }
      clearTimeout(timer)
      if (res.ok) return (await res.json()) as T
      if (res.status === 401 || res.status === 403) {
        throw new BlockedError('token-rejected', `Figma rejected the token (${res.status}) for ${path.split('?')[0]}.`)
      }
      if (res.status === 404) throw new Error(`Figma 404 for ${path.split('?')[0]} — wrong file key or node id?`)
      if (res.status === 429) {
        const waitMs = retryAfterMs(res.headers.get('retry-after'))
        lastReason = `rate-limited (Retry-After ${Math.round(waitMs / 1000)}s)`
        log(`  ! ${lastReason} (attempt ${attempt}/${this.opts.attempts})`)
        if (waitMs > this.opts.maxWaitMs) throw new BlockedError('rate-limited', `Figma rate limit: retry after ${Math.round(waitMs / 1000)}s.`)
        await this.sleep(waitMs)
        continue
      }
      if (res.status >= 500) {
        lastReason = `figma ${res.status}`
        log(`  ! ${lastReason} (attempt ${attempt}/${this.opts.attempts})`)
        await this.sleep(backoff(attempt))
        continue
      }
      throw new Error(`Figma ${res.status} for ${path.split('?')[0]}: ${(await res.text()).slice(0, 200)}`)
    }
    throw new BlockedError(lastReason.startsWith('rate') ? 'rate-limited' : 'unreachable', `Figma unreachable after ${this.opts.attempts} attempts (${lastReason}).`)
  }

  versions(): Promise<{ versions: FigmaVersion[] }> {
    return this.get(`/files/${this.fileKey}/versions`)
  }

  fileShallow(): Promise<{ name: string; version: string; lastModified: string; document: RawNode }> {
    return this.get(`/files/${this.fileKey}?depth=1`)
  }

  /** `depth` omitted = the whole subtree (heavy). */
  nodes(ids: string[], depth?: number): Promise<NodesResponse> {
    const d = depth === undefined ? '' : `&depth=${depth}`
    return this.get(`/files/${this.fileKey}/nodes?ids=${encodeURIComponent(ids.join(','))}${d}`)
  }

  images(ids: string[], scale = 1): Promise<{ err: string | null; images: Record<string, string | null> }> {
    return this.get(`/images/${this.fileKey}?ids=${encodeURIComponent(ids.join(','))}&format=png&scale=${scale}`)
  }

  async download(url: string): Promise<Buffer> {
    const res = await this.fetchImpl(url)
    if (!res.ok) throw new BlockedError('unreachable', `image download failed (${res.status})`)
    return Buffer.from(await res.arrayBuffer())
  }
}

export function retryAfterMs(header: string | null): number {
  if (!header) return 30_000
  const secs = Number(header)
  if (Number.isFinite(secs)) return Math.max(0, secs * 1000)
  const date = Date.parse(header)
  return Number.isFinite(date) ? Math.max(0, date - Date.now()) : 30_000
}

function backoff(attempt: number): number {
  return Math.min(30_000, 1000 * 2 ** (attempt - 1))
}
