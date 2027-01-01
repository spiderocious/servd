import { ENV } from '../config/env'
import { EP } from '../constants/endpoints'
import { tokenStore } from './token-store'
import { getShared } from './global-singleton'

/**
 * GET /stream now accepts auth via either the `Authorization` header or a `?token=<access>` query
 * param (header wins) — the query-param option was added in flagged.md FLAG-07 round 2 to unblock
 * a plain `EventSource`, which can't set custom headers. This client predates that and stays on the
 * header-based approach: a streaming `fetch()` with the header, parsing the
 * `event: \ndata: \n\n` wire format by hand. That's still the preferred path (no token in the URL,
 * so nothing to leak into logs) — switch to `EventSource` + `?token=` only if a simpler client
 * without streaming-fetch support needs this later.
 */

type SseHandler = (data: unknown) => void

class SseClient {
  private controller: AbortController | null = null
  private handlers = new Map<string, Set<SseHandler>>()
  private lastEventId: string | null = null
  private reconnectAttempt = 0
  /** Set when the server answered 403: this person holds no realtime permission, so do not hammer the stream. */
  private refusedUntil = 0
  private stopped = false
  // `connect()` is async and only assigns `this.controller` once it begins. Under React StrictMode the
  // subscribing effect mounts → unmounts → remounts, and a fresh login/restore also fires
  // `restartIfSubscribed()` — so two `connect()` calls can interleave before either sets `controller`,
  // opening two /stream connections to the same tenant. This synchronous latch collapses them to one.
  private connecting = false

  subscribe(event: string, handler: SseHandler): () => void {
    if (!this.handlers.has(event)) this.handlers.set(event, new Set())
    this.handlers.get(event)!.add(handler)
    if (!this.controller && !this.connecting) this.connect()
    return () => {
      this.handlers.get(event)?.delete(handler)
    }
  }

  stop() {
    this.stopped = true
    this.controller?.abort()
    this.controller = null
    this.connecting = false
  }

  /** Called when a token appears (fresh login, or a refresh completed) — (re)connects only if
   * there's an active subscriber waiting and no connection already in flight. */
  restartIfSubscribed() {
    this.refusedUntil = 0 // a fresh token may carry new permissions: give the stream another chance
    if (this.handlers.size > 0 && !this.controller && !this.connecting) this.connect()
  }

  private async connect() {
    if (this.connecting) return // a concurrent connect() is already standing up the stream
    this.connecting = true
    if (Date.now() < this.refusedUntil) {
      this.connecting = false
      return
    }
    this.stopped = false
    this.controller = new AbortController()
    const token = tokenStore.getAccessToken()
    if (!token) {
      // no session yet; a subscriber arriving after login re-triggers via subscribe()
      this.controller = null
      this.connecting = false
      return
    }

    try {
      const headers: Record<string, string> = {
        Authorization: `Bearer ${token}`,
        Accept: 'text/event-stream',
      }
      if (this.lastEventId) headers['Last-Event-ID'] = this.lastEventId

      const res = await fetch(`${ENV.API_BASE_URL}/api/v1${EP.STREAM}`, {
        headers,
        signal: this.controller.signal,
      })
      if (res.status === 403) {
        // A permission refusal is a verdict, not an outage (QA 2026-12-31: a view-only person retried /stream
        // every 30 s forever). Stay quiet for 10 minutes; a token refresh after a role change gets another try.
        this.refusedUntil = Date.now() + 10 * 60_000
        this.controller = null
        this.connecting = false
        return
      }
      if (!res.ok || !res.body) throw new Error(`SSE connect failed: ${res.status}`)

      // Handshake done — the connection is live and `controller` now guards against a second connect.
      // Release the synchronous latch so a legitimate later reconnect isn't blocked.
      this.connecting = false
      this.reconnectAttempt = 0
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (!this.stopped) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })

        let sepIndex: number
        while ((sepIndex = buffer.indexOf('\n\n')) !== -1) {
          const rawEvent = buffer.slice(0, sepIndex)
          buffer = buffer.slice(sepIndex + 2)
          this.dispatch(rawEvent)
        }
      }
    } catch {
      // fall through to reconnect below unless we were deliberately stopped
    }

    this.controller = null
    this.connecting = false
    if (!this.stopped) this.scheduleReconnect()
  }

  private dispatch(rawEvent: string) {
    let eventName = 'message'
    let data = ''
    for (const line of rawEvent.split('\n')) {
      if (line.startsWith('id:')) this.lastEventId = line.slice(3).trim()
      else if (line.startsWith('event:')) eventName = line.slice(6).trim()
      else if (line.startsWith('data:')) data += line.slice(5).trim()
    }
    if (!data) return
    let parsed: unknown
    try {
      parsed = JSON.parse(data)
    } catch {
      parsed = data
    }
    this.handlers.get(eventName)?.forEach((h) => h(parsed))
  }

  private scheduleReconnect() {
    this.reconnectAttempt += 1
    const delay = Math.min(1000 * 2 ** this.reconnectAttempt, 30_000)
    setTimeout(() => {
      if (!this.stopped && this.handlers.size > 0) this.connect()
    }, delay)
  }
}

// ONE SseClient per process, anchored on the global bucket. @servd/api can evaluate twice under Vite
// + StrictMode's remount (see global-singleton.ts); a module-level `new SseClient()` would be
// duplicated, giving two clients each with their own `connecting` latch and `controller` — so neither
// guards the other and two /stream connections open on reload (observed live). Sharing one instance
// means the `connecting` latch actually collapses the concurrent connects to a single stream.
const shared = getShared() as { sseClient?: SseClient; sseSubscribed?: boolean }
if (!shared.sseClient) shared.sseClient = new SseClient()
export const sseClient = shared.sseClient

// Wire the token-store → stream lifecycle exactly once, even if this module evaluates twice.
if (!shared.sseSubscribed) {
  shared.sseSubscribed = true
  tokenStore.subscribe(() => {
    if (tokenStore.getAccessToken()) {
      sseClient.restartIfSubscribed()
    } else {
      sseClient.stop()
    }
  })
}
