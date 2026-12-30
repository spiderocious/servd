import { describe, expect, it } from 'vitest'
import { toCsv } from './csv'
import { accountLabel, clockLabel } from './format'

describe('csv + format helpers', () => {
  it('quotes cells that contain commas, quotes or newlines', () => {
    expect(toCsv([['a', 'b,c', 'say "hi"']])).toBe('a,"b,c","say ""hi"""')
  })
  it('formats a clock time and an account label', () => {
    expect(clockLabel('06:00')).toBe('6:00 am')
    expect(clockLabel('13:30')).toBe('1:30 pm')
    expect(accountLabel('GTBank', '••••4821')).toBe('GTBank •••• 4821')
  })
})
