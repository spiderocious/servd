import { readFileSync } from 'node:fs'
import { inflateRawSync } from 'node:zlib'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

/** The text of mcp/shared.js — also pasted into every MCP plugin script, so both routes share it. */
export const SHARED_SOURCE = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'mcp', 'shared.js'), 'utf8')

interface SharedCore {
  stableStringify: (value: unknown) => string
  cyrb53: (s: string) => string
  frameHash: (tree: unknown) => string
  packText: (s: string) => string
}

// eslint-disable-next-line @typescript-eslint/no-implied-eval -- deliberate: the same source runs in the plugin sandbox
const core = new Function(`${SHARED_SOURCE}\nreturn { stableStringify, cyrb53, frameHash, packText }`)() as SharedCore

export const { stableStringify, cyrb53, frameHash, packText } = core

/** Inverse of packText (base64url → raw DEFLATE → UTF-8), via Node's zlib. */
export function unpackText(s: string): string {
  return inflateRawSync(Buffer.from(s, 'base64url')).toString('utf8')
}
