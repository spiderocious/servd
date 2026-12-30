import { describe, expect, it } from 'vitest'
import { NO_FILTERS, activeFilterCount, salesFilterParams } from './sales-filters'

describe('sales filters', () => {
  it('counts facets, not values', () => {
    expect(activeFilterCount(NO_FILTERS)).toBe(0)
    expect(activeFilterCount({ ...NO_FILTERS, states: ['paid', 'refunded'], amountMin: '5000' })).toBe(2)
  })

  it('builds the archive query string with kobo amounts', () => {
    const p = salesFilterParams(
      { ...NO_FILTERS, states: ['paid', 'cancelled'], amountMin: '1,000', amountMax: '20000', tables: ['t1'], items: ['i1', 'i2'] },
      new Date('2026-12-30T10:00:00Z'),
    )
    expect(p.getAll('state')).toEqual(['paid', 'cancelled'])
    expect(p.get('amountMin')).toBe('100000')
    expect(p.get('amountMax')).toBe('2000000')
    expect(p.getAll('table')).toEqual(['t1'])
    expect(p.getAll('item')).toEqual(['i1', 'i2'])
  })

  it('maps a date preset to from/to', () => {
    const p = salesFilterParams({ ...NO_FILTERS, date: 'yesterday' }, new Date('2026-12-30T10:00:00Z'))
    expect(p.get('from')).not.toBeNull()
    expect(p.get('to')).not.toBeNull()
  })
})
