import { describe, expect, it } from 'vitest'
import { makeZip } from './qr-zip'

describe('makeZip', () => {
  it('writes a well-formed STORE archive', async () => {
    const zip = makeZip([
      { name: 'a.txt', data: new TextEncoder().encode('hello') },
      { name: 'b.txt', data: new TextEncoder().encode('world!') },
    ])
    const bytes = new Uint8Array(await zip.arrayBuffer())
    const view = new DataView(bytes.buffer)
    expect(view.getUint32(0, true)).toBe(0x04034b50) // first local header
    // End-of-central-directory record: signature + 2 entries.
    const eocd = bytes.length - 22
    expect(view.getUint32(eocd, true)).toBe(0x06054b50)
    expect(view.getUint16(eocd + 10, true)).toBe(2)
    // CRC32 of "hello" = 0x3610a686
    expect(view.getUint32(14, true)).toBe(0x3610a686)
  })
})
