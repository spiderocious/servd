// figma-sync shared core — plain JS, no imports/exports. The SAME text runs in two places:
//   1. inside the Figma plugin sandbox (pasted ahead of mcp/export.js by `pnpm figma mcp-script`), and
//   2. in Node (lib/shared.ts loads it with `new Function`).
// So canonical JSON, the frame hash and the transport codec are byte-identical on both routes.

/** Deterministic JSON — sorted keys, undefined dropped. The only input to frameHash. */
function stableStringify(value) {
  if (value === null || typeof value !== 'object') return JSON.stringify(value)
  if (Array.isArray(value)) return '[' + value.map(stableStringify).join(',') + ']'
  const keys = Object.keys(value).filter((k) => value[k] !== undefined).sort()
  return '{' + keys.map((k) => JSON.stringify(k) + ':' + stableStringify(value[k])).join(',') + '}'
}

/** cyrb53 — a fast 53-bit string hash (no BigInt / crypto needed in the plugin sandbox). */
function cyrb53(str) {
  let h1 = 0xdeadbeef ^ 0, h2 = 0x41c6ce57 ^ 0
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i)
    h1 = Math.imul(h1 ^ ch, 2654435761)
    h2 = Math.imul(h2 ^ ch, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(14, '0')
}

/** Hash of a normalized frame tree. Identical whichever route produced the tree. */
function frameHash(tree) {
  return 'c53:' + cyrb53(stableStringify(tree))
}

function utf8Bytes(str) {
  const out = []
  for (let i = 0; i < str.length; i++) {
    let cp = str.charCodeAt(i)
    if (cp >= 0xd800 && cp <= 0xdbff && i + 1 < str.length) {
      const lo = str.charCodeAt(i + 1)
      if (lo >= 0xdc00 && lo <= 0xdfff) { cp = 0x10000 + ((cp - 0xd800) << 10) + (lo - 0xdc00); i++ }
    }
    if (cp < 0x80) out.push(cp)
    else if (cp < 0x800) out.push(0xc0 | (cp >> 6), 0x80 | (cp & 63))
    else if (cp < 0x10000) out.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63))
    else out.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63))
  }
  return out
}

const B64URL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'

function base64url(bytes) {
  let out = ''
  let i = 0
  for (; i + 2 < bytes.length; i += 3) {
    const v = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2]
    out += B64URL[(v >> 18) & 63] + B64URL[(v >> 12) & 63] + B64URL[(v >> 6) & 63] + B64URL[v & 63]
  }
  if (i < bytes.length) {
    const v = (bytes[i] << 16) | ((i + 1 < bytes.length ? bytes[i + 1] : 0) << 8)
    out += B64URL[(v >> 18) & 63] + B64URL[(v >> 12) & 63]
    if (i + 1 < bytes.length) out += B64URL[(v >> 6) & 63]
  }
  return out
}

const LEN_BASE = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258]
const LEN_EXTRA = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]
const DIST_BASE = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577]
const DIST_EXTRA = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]

/**
 * Raw DEFLATE (RFC 1951): LZ77 over a 32 KB window with hash chains, one fixed-Huffman block. Node
 * decodes it with zlib.inflateRawSync. ~15x on normalized frame JSON (use_figma caps a return at 64 KB).
 */
function deflateRaw(bytes) {
  const out = []
  let acc = 0, nbits = 0
  const put = (value, n) => { // LSB-first
    acc |= value << nbits
    nbits += n
    while (nbits >= 8) { out.push(acc & 255); acc >>>= 8; nbits -= 8 }
  }
  const putRev = (code, len) => { // Huffman codes go MSB-first
    let r = 0
    for (let i = 0; i < len; i++) r = (r << 1) | ((code >> i) & 1)
    put(r, len)
  }
  const lit = (c) => {
    if (c < 144) putRev(0x30 + c, 8)
    else if (c < 256) putRev(0x190 + c - 144, 9)
    else if (c < 280) putRev(c - 256, 7)
    else putRev(0xc0 + c - 280, 8)
  }
  const match = (len, dist) => {
    let li = 28
    while (LEN_BASE[li] > len) li--
    lit(257 + li)
    if (LEN_EXTRA[li]) put(len - LEN_BASE[li], LEN_EXTRA[li])
    let di = 29
    while (DIST_BASE[di] > dist) di--
    putRev(di, 5)
    if (DIST_EXTRA[di]) put(dist - DIST_BASE[di], DIST_EXTRA[di])
  }
  put(1, 1) // BFINAL
  put(1, 2) // BTYPE = 01, fixed Huffman
  const n = bytes.length
  const WSIZE = 32768, HBITS = 15, MAXCHAIN = 48
  const head = new Int32Array(1 << HBITS).fill(-1)
  const prev = new Int32Array(WSIZE)
  const hash = (i) => (((bytes[i] << 10) ^ (bytes[i + 1] << 5) ^ bytes[i + 2]) & ((1 << HBITS) - 1))
  const insert = (i) => {
    if (i + 2 >= n) return
    const h = hash(i)
    prev[i & (WSIZE - 1)] = head[h]
    head[h] = i
  }
  let i = 0
  while (i < n) {
    let bestLen = 0, bestDist = 0
    if (i + 2 < n) {
      let cand = head[hash(i)]
      let chain = MAXCHAIN
      const maxLen = Math.min(258, n - i)
      while (cand >= 0 && i - cand <= WSIZE && chain-- > 0) {
        if (bytes[cand + bestLen] === bytes[i + bestLen]) {
          let l = 0
          while (l < maxLen && bytes[cand + l] === bytes[i + l]) l++
          if (l > bestLen) { bestLen = l; bestDist = i - cand; if (l === maxLen) break }
        }
        cand = prev[cand & (WSIZE - 1)]
      }
    }
    if (bestLen >= 3) {
      match(bestLen, bestDist)
      for (let k = 0; k < bestLen; k++) insert(i + k)
      i += bestLen
    } else {
      lit(bytes[i])
      insert(i)
      i++
    }
  }
  lit(256) // end of block
  if (nbits > 0) out.push(acc & 255)
  return out
}

/** The transport encoding every MCP export uses: UTF-8 → raw DEFLATE → base64url. */
function packText(str) {
  return base64url(deflateRaw(utf8Bytes(str)))
}
