import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { WEB_ROOT } from './paths.ts'

/**
 * The Figma personal access token. Read from `FIGMA_TOKEN`, else from the gitignored
 * `web/tools/figma-sync/.env` (`FIGMA_TOKEN=figd_…`). Never printed — use `mask()` for any output.
 */
export function loadToken(): string | null {
  const fromEnv = process.env['FIGMA_TOKEN']
  if (fromEnv && fromEnv.trim()) return fromEnv.trim()
  const file = join(WEB_ROOT, 'tools', 'figma-sync', '.env')
  if (!existsSync(file)) return null
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const m = /^\s*FIGMA_TOKEN\s*=\s*(.+?)\s*$/.exec(line)
    if (m?.[1]) return m[1].replace(/^['"]|['"]$/g, '')
  }
  return null
}

export function mask(token: string): string {
  return token.length <= 8 ? '***' : `${token.slice(0, 5)}…${token.slice(-2)}`
}
