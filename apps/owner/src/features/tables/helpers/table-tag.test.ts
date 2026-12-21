import { describe, expect, it } from 'vitest'
import { tableTag } from './table-tag'

describe('tableTag', () => {
  it('uses the first letter + trailing number', () => {
    expect(tableTag('Table 8')).toBe('T8')
    expect(tableTag('Terrace 12')).toBe('T12')
    expect(tableTag('  window 3 ')).toBe('W3')
  })
  it('falls back to initials, then the first two letters', () => {
    expect(tableTag('VIP room')).toBe('VR')
    expect(tableTag('Bar')).toBe('BA')
    expect(tableTag('')).toBe('')
  })
})
