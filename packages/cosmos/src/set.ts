import { CATALOGUE, type PermKey } from './catalogue.generated'

const BY_NO: Record<number, PermKey> = {}
for (const k of Object.keys(CATALOGUE) as PermKey[]) BY_NO[CATALOGUE[k].codeNo] = k

/** What a person holds. Built from the permission keys the server sends, or from a token's `pb` bitset. */
export class PermSet {
  private readonly keys: ReadonlySet<string>
  constructor(keys: Iterable<string>) {
    this.keys = new Set(keys)
  }
  has(k: PermKey): boolean {
    return this.keys.has(k)
  }
  hasAny(ks: readonly PermKey[]): boolean {
    return ks.some((k) => this.keys.has(k))
  }
  hasAll(ks: readonly PermKey[]): boolean {
    return ks.every((k) => this.keys.has(k))
  }
  get size(): number {
    return this.keys.size
  }
  toArray(): string[] {
    return [...this.keys]
  }
}

export const EMPTY_SET = new PermSet([])

/** Decode a token's `pb` claim (base64url bitset; bit n-1 = catalogue number n) into a PermSet. */
export function decodeBits(pb: string | undefined | null): PermSet {
  if (!pb) return EMPTY_SET
  const b64 = pb.replace(/-/g, '+').replace(/_/g, '/')
  let bin = ''
  try {
    bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4))
  } catch {
    return EMPTY_SET
  }
  const out: string[] = []
  for (let i = 0; i < bin.length; i++) {
    const byte = bin.charCodeAt(i)
    for (let bit = 0; bit < 8; bit++) {
      if (byte & (1 << bit)) {
        const k = BY_NO[i * 8 + bit + 1]
        if (k) out.push(k)
      }
    }
  }
  return new PermSet(out)
}

/** Read the permission set out of an access token (no verification: the server does that). */
export function setFromToken(token: string | null | undefined): PermSet {
  if (!token) return EMPTY_SET
  const part = token.split('.')[1]
  if (!part) return EMPTY_SET
  try {
    const json = JSON.parse(atob(part.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(part.length / 4) * 4, '=')))
    return decodeBits(json.pb)
  } catch {
    return EMPTY_SET
  }
}
