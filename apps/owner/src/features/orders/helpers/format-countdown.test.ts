import { describe, expect, it } from 'vitest'
import { formatCountdown } from './format-countdown'

describe('formatCountdown', () => {
  it('formats minutes and seconds', () => {
    expect(formatCountdown(19 * 60_000)).toBe('19:00')
    expect(formatCountdown(18 * 60_000 + 42_000)).toBe('18:42')
    expect(formatCountdown(9_000)).toBe('00:09')
  })
  it('rounds a partial second up so it never shows 00:00 with time left', () => {
    expect(formatCountdown(1)).toBe('00:01')
    expect(formatCountdown(59_001)).toBe('01:00')
  })
  it('clamps at zero', () => {
    expect(formatCountdown(0)).toBe('00:00')
    expect(formatCountdown(-5_000)).toBe('00:00')
  })
  it('switches to h:mm:ss past an hour', () => {
    expect(formatCountdown(65 * 60_000)).toBe('1:05:00')
    expect(formatCountdown(3_600_000 - 1)).toBe('1:00:00')
  })
})
