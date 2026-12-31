import { describe, expect, it } from 'vitest'
import { tableSerial, type SerialTable } from './table-serial'

const t = (id: string, label: string, createdAt: string): SerialTable => ({ id, label, createdAt })

describe('tableSerial', () => {
  const tables = [
    t('a', 'Table 04', '2026-01-01'),
    t('b', 'Tamberma', '2026-01-02'),
    t('c', 'Window seat', '2026-01-03'),
    t('d', 'T12', '2026-01-04'),
    t('e', 'Table 2 · Patio 3', '2026-01-05'),
    t('f', 'Table 2024', '2026-01-06'),
  ]
  it('uses the number in the label, without leading zeros', () => {
    expect(tableSerial('a', tables)).toBe('4')
    expect(tableSerial('d', tables)).toBe('12')
  })
  it('uses the last number when a label has several', () => {
    expect(tableSerial('e', tables)).toBe('3')
  })
  it('caps long numbers to 3 digits so the tile cannot overflow', () => {
    expect(tableSerial('f', tables)).toBe('024')
  })
  it('gives named tables a stable serial from creation order', () => {
    expect(tableSerial('b', tables)).toBe('2')
    expect(tableSerial('c', tables)).toBe('3')
  })
  it('is a dash for no table or an unknown table', () => {
    expect(tableSerial(null, tables)).toBe('–')
    expect(tableSerial('zzz', tables)).toBe('–')
  })
})
