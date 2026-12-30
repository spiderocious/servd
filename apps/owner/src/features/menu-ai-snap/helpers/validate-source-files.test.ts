import { describe, expect, it } from 'vitest'
import { MAX_BYTES, validateSourceFiles } from './validate-source-files'

const file = (name: string, type: string) => new File(['x'], name, { type })

function sized(name: string, type: string, size: number): File {
  const f = new File(['x'], name, { type })
  Object.defineProperty(f, 'size', { value: size })
  return f
}

describe('validateSourceFiles', () => {
  it('accepts photos and PDFs', () => {
    const r = validateSourceFiles([file('a.jpg', 'image/jpeg'), file('b.pdf', 'application/pdf')], 10)
    expect(r.accepted).toHaveLength(2)
    expect(r.rejected).toHaveLength(0)
  })

  it('rejects oversize and non-menu files with a reason each', () => {
    const r = validateSourceFiles([sized('big.jpg', 'image/jpeg', MAX_BYTES + 1), file('Drinks-menu.docx', 'application/msword')], 10)
    expect(r.accepted).toHaveLength(0)
    expect(r.rejected.map((x) => x.name)).toEqual(['big.jpg', 'Drinks-menu.docx'])
    expect(r.rejected[0]?.reason).toMatch(/10 MB/)
    expect(r.rejected[1]?.reason).toMatch(/PDF/)
  })

  it('stops at the 10-file cap', () => {
    const files = Array.from({ length: 4 }, (_, i) => file(`p${i}.png`, 'image/png'))
    const r = validateSourceFiles(files, 2)
    expect(r.accepted).toHaveLength(2)
    expect(r.rejected).toHaveLength(2)
  })
})
