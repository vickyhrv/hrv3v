// v1-only deploy bundle → ship/v1/ (push this folder to a separate git repo).
import { cpSync, existsSync, mkdirSync, rmSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const legacy = process.env.HRV_LEGACY_DIST || join(root, '..', 'hrv-ec2', 'dist')
const out = join(root, 'apps', 'lumen', 'out')
const target = join(root, 'ship', 'v1')
const dist = join(target, 'dist')

if (!existsSync(out)) throw new Error('Build first: npm run build:v1')

const legacyStatic = ['media']
rmSync(dist, { recursive: true, force: true })
mkdirSync(join(target, 'deploy'), { recursive: true })

cpSync(out, dist, { recursive: true })
for (const dir of legacyStatic) {
  const src = join(legacy, dir)
  if (existsSync(src)) cpSync(src, join(dist, dir), { recursive: true })
}

for (const name of ['v2', 'v3']) rmSync(join(dist, name), { recursive: true, force: true })
for (const f of ['version-switch.js', 'enhance.css']) rmSync(join(dist, f), { force: true })

for (const f of ['server.mjs', 'Dockerfile', 'run.sh']) {
  cpSync(join(root, 'deploy', f), join(target, 'deploy', f))
}

const walk = (dir) =>
  readdirSync(dir, { recursive: true })
    .map((f) => join(dir, f))
    .filter((f) => statSync(f).isFile())
const pages = walk(dist).filter((f) => f.replaceAll('\\', '/').endsWith('/index.html')).length
console.log(`v1 bundle: ${target} (${pages} HTML files)`)