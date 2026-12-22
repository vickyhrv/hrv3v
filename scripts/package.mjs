// Assembles one deployable bundle: the redesign (both versions share one static export),
// legacy pages for routes not rebuilt, an untouched copy of the existing site under /existing/,
// and the enhanced existing site (same pages plus enhance.css) under /enhanced/.
import { cpSync, existsSync, rmSync, mkdirSync, readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'
import { createHash } from 'node:crypto'

const root = join(import.meta.dirname, '..')
const legacy = process.env.HRV_LEGACY_DIST || join(root, '..', 'hrv-ec2', 'dist')
const out = join(root, 'apps', 'lumen', 'out')
const target = join(root, 'deploy-out', 'site')
const dist = join(target, 'dist')

if (!existsSync(out)) throw new Error('Build first: npm run build')

const hashed = (file) => `${file}?h=${createHash('sha256').update(readFileSync(join(root, 'deploy', file))).digest('hex').slice(0, 10)}`
const SWITCH_TAG = `<script src="/${hashed('version-switch.js')}" defer></script>`
const ENHANCE_TAG = `<link rel="stylesheet" href="/${hashed('enhance.css')}">`

const walk = (dir) => readdirSync(dir, { recursive: true }).map((f) => join(dir, f)).filter((f) => statSync(f).isFile())
const injectSwitch = (html) => (html.includes('/version-switch.js') ? html : html.replace('</body>', `${SWITCH_TAG}</body>`))

// Root-relative URLs whose first segment is a top-level legacy entry get the copy's prefix; /api/ stays shared.
const entries = [...readdirSync(legacy), 'page'].filter((e) => e !== 'api').map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
const rootRef = new RegExp(`(["'\`(=,\\s])/(${entries.sort((a, b) => b.length - a.length).join('|')})(?=[/"'\`)?#\\s,$]|$)`, 'g')
const prefixUrls = (text, prefix) => text.replace(rootRef, `$1${prefix}/$2`).replace(/(href|action)="\/"/g, `$1="${prefix}/"`)

function legacyCopy(name, transformHtml = (html) => html) {
  const dir = join(dist, name)
  cpSync(legacy, dir, { recursive: true })
  for (const file of walk(dir)) {
    const ext = extname(file)
    if (!['.html', '.css', '.js'].includes(ext)) continue
    let text = prefixUrls(readFileSync(file, 'utf8'), `/${name}`)
    if (ext === '.html') text = injectSwitch(transformHtml(text))
    writeFileSync(file, text)
  }
}

rmSync(target, { recursive: true, force: true })
mkdirSync(join(target, 'deploy'), { recursive: true })

cpSync(legacy, dist, { recursive: true })
for (const file of walk(dist)) if (extname(file) === '.html') writeFileSync(file, injectSwitch(readFileSync(file, 'utf8')))
legacyCopy('existing')
legacyCopy('enhanced', (html) => html.replace('</head>', `${ENHANCE_TAG}</head>`))

cpSync(out, dist, { recursive: true, force: true })
for (const f of ['version-switch.js', 'enhance.css']) cpSync(join(root, 'deploy', f), join(dist, f))
for (const f of ['server.mjs', 'Dockerfile', 'run.sh']) cpSync(join(root, 'deploy', f), join(target, 'deploy', f))
console.log(`bundle: ${target}`)
