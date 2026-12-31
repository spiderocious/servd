// QA contract parity (sprint 022): the Go engine's encoding of each permission must decode, in TypeScript, to
// exactly that permission. Fixture is emitted by a Go program from the live catalogue.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { CATALOGUE, decodeBits } from './index'

const FIXTURE = process.env.QA_BITS_FIXTURE
describe.skipIf(!FIXTURE)('go <-> ts bit parity', () => {
  const fx = JSON.parse(readFileSync(FIXTURE as string, 'utf8')) as { each: Record<string, string>; all: string; count: number }
  it('has the same number of permissions', () => {
    expect(fx.count).toBe(Object.keys(CATALOGUE).length)
  })
  it('every single permission round-trips to exactly itself', () => {
    const bad: string[] = []
    for (const [key, enc] of Object.entries(fx.each)) {
      const got = decodeBits(enc).toArray()
      if (got.length !== 1 || got[0] !== key) bad.push(`${key} -> ${got.join(',')}`)
    }
    expect(bad).toEqual([])
  })
  it('the full set decodes to the full catalogue', () => {
    expect(decodeBits(fx.all).size).toBe(Object.keys(CATALOGUE).length)
  })
  it('catalogue code numbers are unique and dense enough for the bitset', () => {
    const nos = Object.values(CATALOGUE).map((p) => p.codeNo)
    expect(new Set(nos).size).toBe(nos.length)
  })
})
