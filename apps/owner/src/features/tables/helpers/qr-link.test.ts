import { describe, expect, it } from 'vitest'
import { displayLink, splitQrUrl } from './qr-link'

describe('qr links', () => {
  it('splits host and code', () => {
    expect(splitQrUrl('https://getservd.io/m/peppersoup-t08')).toEqual({ domain: 'getservd.io/m', code: 'peppersoup-t08' })
  })
  it('strips the scheme for display', () => {
    expect(displayLink('https://getservd.io/m/abc')).toBe('getservd.io/m/abc')
  })
})
