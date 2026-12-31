import { describe, expect, it } from 'vitest'
import { CATALOGUE, PermSet, decide, decodeBits, denialCode } from './index'

describe('cosmos', () => {
  it('has the whole catalogue', () => {
    expect(Object.keys(CATALOGUE).length).toBe(417)
  })
  it('decodes a bitset by catalogue number', () => {
    // bit for codeNo 1 (account.2fa.backup-codes) = first byte, bit 0
    const set = decodeBits('AQ')
    expect(set.has('account.2fa.backup-codes')).toBe(true)
    expect(set.size).toBe(1)
  })
  it('refuses what is not held, with that permission\'s own code', () => {
    const a = decide(new PermSet([]), 'order.view')
    expect(a.allowed).toBe(false)
    expect(a.code).toBe(denialCode('order.view'))
    expect(a.code).toMatch(/^SV-PERM-ERR-\d{4}$/)
  })
  it('allows what is held', () => {
    expect(decide(new PermSet(['order.view']), 'order.view').allowed).toBe(true)
  })
  it('asks for an upgrade when the plan lacks the feature, before looking at what is held', () => {
    const a = decide(new PermSet(['report.export.csv']), 'report.export.csv', { csv_export: false })
    expect(a).toMatchObject({ allowed: false, effect: 'upsell', reason: 'not_entitled' })
    expect(decide(new PermSet(['report.export.csv']), 'report.export.csv', { csv_export: true }).allowed).toBe(true)
  })
  it('does not nudge to upgrade when plan features are not known yet', () => {
    expect(decide(new PermSet(['report.export.csv']), 'report.export.csv', undefined).allowed).toBe(true)
  })
})
