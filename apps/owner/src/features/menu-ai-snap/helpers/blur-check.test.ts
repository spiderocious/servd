import { describe, expect, it } from 'vitest'
import { BLUR_THRESHOLD, laplacianVariance } from './blur-check'

describe('laplacianVariance', () => {
  it('is ~0 for a flat (featureless) image and high for sharp edges', () => {
    const w = 32
    const h = 32
    const flat = new Float32Array(w * h).fill(128)
    const stripes = new Float32Array(w * h)
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) stripes[y * w + x] = x % 2 === 0 ? 0 : 255
    expect(laplacianVariance(flat, w, h)).toBeLessThan(BLUR_THRESHOLD)
    expect(laplacianVariance(stripes, w, h)).toBeGreaterThan(BLUR_THRESHOLD)
  })
})
