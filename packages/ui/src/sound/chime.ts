/**
 * playChime — a tiny notification sound, synthesized with the Web Audio API so no binary asset ships
 * (sprint 019 B1). Two distinct tones:
 *   - 'order' — a bright two-note rise, for a NEW ORDER (owner + kitchen).
 *   - 'call'  — a Slack-huddle-style soft double-knock, for a NEW WAITER CALL (owner + waiter).
 *
 * Browsers block audio until the user has interacted with the page; a blocked play rejects silently
 * (we never throw into a notification path). The caller gates on its own on/off preference — this
 * helper just plays when asked.
 */

export type ChimeKind = 'order' | 'call'

// One shared AudioContext, created lazily on first play (after a user gesture, per autoplay rules).
let ctx: AudioContext | null = null

function audioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  try {
    if (!ctx) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctor) return null
      ctx = new Ctor()
    }
    return ctx
  } catch {
    return null
  }
}

/** One short sine beep with a soft attack/decay envelope, so it never clicks. */
function beep(ac: AudioContext, freq: number, startAt: number, durationMs: number, peak = 0.18) {
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = 'sine'
  osc.frequency.value = freq
  const dur = durationMs / 1000
  gain.gain.setValueAtTime(0, startAt)
  gain.gain.linearRampToValueAtTime(peak, startAt + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + dur)
  osc.connect(gain).connect(ac.destination)
  osc.start(startAt)
  osc.stop(startAt + dur)
}

/**
 * Play the chime for `kind`. Resumes a suspended context first (Safari), and swallows any failure —
 * a notification must never throw.
 */
export function playChime(kind: ChimeKind): void {
  const ac = audioContext()
  if (!ac) return
  const start = () => {
    const t = ac.currentTime + 0.02
    if (kind === 'order') {
      // bright two-note rise
      beep(ac, 660, t, 120)
      beep(ac, 880, t + 0.12, 160)
    } else {
      // soft double-knock (huddle-style)
      beep(ac, 520, t, 110, 0.14)
      beep(ac, 520, t + 0.18, 140, 0.14)
    }
  }
  try {
    if (ac.state === 'suspended') {
      void ac.resume().then(start).catch(() => {})
    } else {
      start()
    }
  } catch {
    // ignore — never throw from a notification
  }
}
