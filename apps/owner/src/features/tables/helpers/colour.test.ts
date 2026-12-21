import { describe, expect, it } from 'vitest'
import { isScannableColour, relativeLuminance } from './colour'

describe('QR colour contrast', () => {
  it('accepts the brand + preset colours', () => {
    for (const c of ['#1E3A8A', '#111111', '#157F3D', '#B8230F', '#B4540A']) expect(isScannableColour(c)).toBe(true)
  })
  it('rejects colours too light to scan on white', () => {
    for (const c of ['#FFFFFF', '#F5F5F4', '#FFE066', '#A0E0FF']) expect(isScannableColour(c)).toBe(false)
  })
  it('treats malformed input as unscannable', () => {
    expect(relativeLuminance('blue')).toBe(1)
    expect(isScannableColour('')).toBe(false)
  })
})
