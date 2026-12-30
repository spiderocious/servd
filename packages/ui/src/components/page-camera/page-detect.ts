/**
 * On-device "is the whole page in view, and are we holding still?" check for the page camera. No network, no AI: a
 * handful of cheap statistics over a tiny greyscale sample of the video frame inside the guide rectangle.
 *  - brightness: not too dark, not blown out;
 *  - detail: enough edge energy to be a page of text/prices rather than a table or a wall;
 *  - stillness: little change since the previous sample.
 */
export interface FrameSample {
  /** Greyscale pixels, row-major. */
  data: Uint8ClampedArray
  width: number
  height: number
}

export interface FrameVerdict {
  tooDark: boolean
  tooBright: boolean
  /** True when the frame has page-like detail (edge energy above a threshold). */
  hasDetail: boolean
  /** Mean absolute difference from the previous sample, 0–255 (null for the first sample). */
  motion: number | null
}

const DARK = 55
const BRIGHT = 235
const MIN_EDGE = 5.5
const STILL_MAX = 6

export function analyseFrame(cur: FrameSample, prev: FrameSample | null): FrameVerdict {
  const { data, width, height } = cur
  let sum = 0
  for (let i = 0; i < data.length; i++) sum += data[i] ?? 0
  const mean = sum / Math.max(1, data.length)

  // Edge energy: mean absolute horizontal + vertical gradient.
  let edge = 0
  let n = 0
  for (let y = 1; y < height; y++) {
    for (let x = 1; x < width; x++) {
      const i = y * width + x
      const c = data[i] ?? 0
      edge += Math.abs(c - (data[i - 1] ?? 0)) + Math.abs(c - (data[i - width] ?? 0))
      n++
    }
  }
  const edgeMean = n > 0 ? edge / n : 0

  let motion: number | null = null
  if (prev && prev.data.length === data.length) {
    let d = 0
    for (let i = 0; i < data.length; i++) d += Math.abs((data[i] ?? 0) - (prev.data[i] ?? 0))
    motion = d / Math.max(1, data.length)
  }
  return { tooDark: mean < DARK, tooBright: mean > BRIGHT, hasDetail: edgeMean >= MIN_EDGE, motion }
}

/** The hint to show for a verdict, and whether the page is ready to shoot. */
export function hintFor(v: FrameVerdict): { text: string; ready: boolean } {
  if (v.tooDark) return { text: 'Too dark. Move to better light', ready: false }
  if (v.tooBright) return { text: 'Too bright. Reduce the glare', ready: false }
  if (!v.hasDetail) return { text: 'Fit the whole page inside the box', ready: false }
  if (v.motion !== null && v.motion > STILL_MAX) return { text: 'Hold still…', ready: false }
  return { text: 'Whole page in view. Hold still', ready: true }
}
