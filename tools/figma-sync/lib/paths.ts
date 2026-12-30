import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))

/** `web/` — the monorepo root (screens, @servd/ui, apps). */
export const WEB_ROOT = resolve(here, '../../..')
/** `/codebases/2027` — the workspace root (backend, mail-templates, ai-engineering). */
export const WORKSPACE_ROOT = resolve(WEB_ROOT, '..')
/** The contract directory every step reads and writes (sprint 018 §4). */
export const CONTRACT_DIR = process.env['FIGMA_SYNC_DIR'] ?? join(WORKSPACE_ROOT, 'ai-engineering', 'figma')

export const P = {
  config: join(CONTRACT_DIR, 'config.json'),
  rules: join(CONTRACT_DIR, 'mapping-rules.json'),
  inventory: join(CONTRACT_DIR, 'inventory.json'),
  manifest: join(CONTRACT_DIR, 'manifest.json'),
  state: join(CONTRACT_DIR, 'state.json'),
  ledger: join(CONTRACT_DIR, 'reports', 'ledger.json'),
  reports: join(CONTRACT_DIR, 'reports'),
  snapshots: join(CONTRACT_DIR, 'snapshots'),
  snapshotDir: (version: string) => join(CONTRACT_DIR, 'snapshots', version),
  snapshotFile: (version: string, frameId: string) =>
    join(CONTRACT_DIR, 'snapshots', version, `${frameId.replace(/[:;]/g, '-')}.json`),
  componentsFile: (version: string) => join(CONTRACT_DIR, 'snapshots', version, '_components.json'),
  blocked: (step: string) => join(CONTRACT_DIR, 'reports', `blocked-${step}.json`),
}
