// Production build for v1 (no version switcher). Hides /v2 and /v3 routes when the OS allows renaming app/.
import { renameSync, existsSync, rmSync, cpSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'

const root = join(import.meta.dirname, '..')
const app = join(root, 'apps', 'lumen', 'app')
const stash = join(root, '.v1-build-stash')
const hidden = []

function stashRoute(name) {
  const from = join(app, name)
  if (!existsSync(from)) return
  const to = join(stash, name)
  rmSync(to, { recursive: true, force: true })
  mkdirSync(stash, { recursive: true })
  try {
    renameSync(from, to)
  } catch (err) {
    if (err?.code !== 'EPERM' && err?.code !== 'EBUSY') throw err
    cpSync(from, to, { recursive: true })
    rmSync(from, { recursive: true, force: true })
  }
  hidden.push([to, from])
}

function restoreRoutes() {
  for (const [to, from] of hidden) {
    rmSync(from, { recursive: true, force: true })
    try {
      renameSync(to, from)
    } catch {
      cpSync(to, from, { recursive: true })
      rmSync(to, { recursive: true, force: true })
    }
  }
  rmSync(stash, { recursive: true, force: true })
  hidden.length = 0
}

for (const name of ['v2', 'v3']) stashRoute(name)

const r = spawnSync('npm', ['run', 'build', '-w', 'lumen'], {
  cwd: root,
  env: { ...process.env, NEXT_PUBLIC_HRV_SITE: 'production' },
  stdio: 'inherit',
  shell: true,
})

restoreRoutes()
process.exit(r.status ?? 1)