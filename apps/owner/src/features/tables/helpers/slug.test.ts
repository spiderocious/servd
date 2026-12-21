import { describe, expect, it } from 'vitest'
import { sanitizeSlug, shuffleSlug, slugify, suggestSlug } from './slug'

describe('table link slugs', () => {
  it('sanitises to the backend alphabet', () => {
    expect(sanitizeSlug('Pepper Soup  T04!')).toBe('pepper-soup-t04')
    expect(sanitizeSlug('a--b')).toBe('a-b')
    expect(sanitizeSlug('x'.repeat(60))).toHaveLength(40)
  })
  it('slugifies free text', () => {
    expect(slugify('Mama’s Kitchen & Bar')).toBe('mamas-kitchen-and-bar')
    expect(slugify('Café Délice')).toBe('cafe-delice')
  })
  it('suggests business + padded tag', () => {
    expect(suggestSlug('Pepper Soup', 'T8')).toBe('peppersoup-t08')
    expect(suggestSlug('Pepper Soup', 'T12')).toBe('peppersoup-t12')
    expect(suggestSlug('The Pepper Soup', 'T8')).toBe('peppersoup-t08')
    expect(suggestSlug('', 'T1')).toBe('table-t01')
  })
  it('shuffles by appending a short valid suffix', () => {
    const s = shuffleSlug('peppersoup-t08')
    expect(s).toMatch(/^peppersoup-t08-[a-z0-9]{3}$/)
    expect(sanitizeSlug(s)).toBe(s)
  })
})
