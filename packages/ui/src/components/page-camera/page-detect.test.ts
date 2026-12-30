import { describe, expect, it } from 'vitest'
import { analyseFrame, hintFor, type FrameSample } from './page-detect'

const frame = (fill: (x: number, y: number) => number, w = 24, h = 32): FrameSample => {
  const data = new Uint8ClampedArray(w * h)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) data[y * w + x] = fill(x, y)
  return { data, width: w, height: h }
}
// A text-like page: alternating dark/light stripes on a bright background.
const page = frame((x, y) => ((x + y) % 4 < 2 ? 60 : 200))

describe('page detection (on-device, advisory)', () => {
  it('says too dark / too bright before anything else', () => {
    expect(hintFor(analyseFrame(frame(() => 20), null)).text).toMatch(/Too dark/)
    expect(hintFor(analyseFrame(frame(() => 250), null)).text).toMatch(/Too bright/)
  })
  it('asks to fit the page when the frame is flat (no text-like detail)', () => {
    expect(hintFor(analyseFrame(frame(() => 128), null)).text).toMatch(/Fit the whole page/)
  })
  it('is ready when the page has detail and has not moved', () => {
    const first = analyseFrame(page, null)
    const second = analyseFrame(page, page)
    expect(first.hasDetail).toBe(true)
    expect(second.motion).toBe(0)
    expect(hintFor(second)).toEqual({ text: 'Whole page in view. Hold still', ready: true })
  })
  it('says hold still while the camera is moving', () => {
    const moved = frame((x, y) => ((x + y + 1) % 4 < 2 ? 60 : 200))
    expect(hintFor(analyseFrame(moved, page)).ready).toBe(false)
  })
})
