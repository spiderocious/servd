import { spawn, type ChildProcess } from 'node:child_process'
import { createServer } from 'node:net'
import { join } from 'node:path'
import { log } from './io.ts'
import { WEB_ROOT } from './paths.ts'

export interface RunningApp {
  app: string
  url: string
  stop: () => Promise<void>
}

/**
 * Start one app's Vite dev server in MOCK mode on a free random port (never a port already in use —
 * Feranmi's dev servers stay untouched; note-2 port rule). Env is passed on the command line only;
 * no .env file is edited.
 */
export async function startApp(app: string, dir: string): Promise<RunningApp> {
  const port = await freePort()
  const cwd = join(WEB_ROOT, dir)
  const child: ChildProcess = spawn('npx', ['vite', '--port', String(port), '--strictPort', '--bypass-lock', '--host', '127.0.0.1'], {
    cwd,
    env: { ...process.env, VITE_USE_MOCK: 'true', BROWSER: 'none' },
    stdio: ['ignore', 'pipe', 'pipe'],
    detached: true,
  })
  const url = `http://127.0.0.1:${port}`
  let output = ''
  child.stdout?.on('data', (d: Buffer) => { output += d.toString() })
  child.stderr?.on('data', (d: Buffer) => { output += d.toString() })
  const deadline = Date.now() + 90_000
  while (Date.now() < deadline) {
    if (child.exitCode !== null) throw new Error(`${app} dev server exited early:\n${output.slice(-1500)}`)
    try {
      const res = await fetch(url)
      if (res.ok) break
    } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 500))
  }
  log(`  ${app}: mock dev server on ${url}`)
  return {
    app,
    url,
    stop: async () => {
      if (child.pid && child.exitCode === null) {
        try { process.kill(-child.pid, 'SIGTERM') } catch { child.kill('SIGTERM') }
      }
      await new Promise((r) => setTimeout(r, 300))
    },
  }
}

function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const srv = createServer()
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address()
      const port = typeof addr === 'object' && addr ? addr.port : 0
      srv.close(() => (port ? resolve(port) : reject(new Error('no free port'))))
    })
    srv.on('error', reject)
  })
}

/** Launch the system Chrome headless through Playwright (no browser download needed). */
export async function launchBrowser(): Promise<import('@playwright/test').Browser> {
  const { chromium } = await import('@playwright/test')
  return chromium.launch({ channel: 'chrome', headless: true })
}
