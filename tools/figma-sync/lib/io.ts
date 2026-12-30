import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

export function readJson<T>(file: string): T {
  return JSON.parse(readFileSync(file, 'utf8')) as T
}

export function readJsonOr<T>(file: string, fallback: T): T {
  return existsSync(file) ? readJson<T>(file) : fallback
}

export function writeJson(file: string, value: unknown): void {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`)
}

export function writeText(file: string, text: string): void {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, text)
}

/** Deterministic JSON (sorted keys) — shared with the MCP plugin route (mcp/shared.js). */
export { stableStringify } from './shared.ts'

export function today(): string {
  return new Date().toISOString().slice(0, 10)
}

export function log(msg: string): void {
  process.stderr.write(`${msg}\n`)
}
