// Runs a packaged bundle on the real server, then checks every rebuilt page, every referenced asset and both forms.
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises'
import { readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import assert from 'node:assert/strict'

const port = Number(process.argv[2] ?? 18700)
const root = join(import.meta.dirname, '..')
const bundle = join(root, 'deploy-out', 'site')
const out = join(root, 'apps', 'lumen', 'out')
const origin = `http://127.0.0.1:${port}`
const inbox = await mkdtemp(join(tmpdir(), 'hrv-smoke-'))

const app = spawn(process.execPath, [join(bundle, 'deploy', 'server.mjs')], {
  env: { ...process.env, HRV_INBOX: inbox, HRV_ORIGIN: origin, PORT: String(port) },
  stdio: ['ignore', 'pipe', 'inherit'],
})

try {
  await Promise.race([once(app.stdout, 'data'), once(app, 'exit').then(() => { throw new Error('Server failed to start') })])
  const pages = readdirSync(out, { recursive: true })
    .map((f) => f.replaceAll('\\', '/'))
    .filter((f) => f.endsWith('index.html') && !f.startsWith('_') && !f.includes('404'))
  const assets = new Set()
  const failures = []

  for (const file of pages) {
    const route = '/' + file.slice(0, -'index.html'.length)
    const res = await fetch(origin + route, { redirect: 'manual' })
    if (res.status !== 200) { failures.push(`${route} -> ${res.status}`); continue }
    const html = await res.text()
    for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) assets.add(url)
    for (const [, set] of html.matchAll(/srcSet="([^"]+)"/gi)) for (const part of set.split(',')) assets.add(part.trim().split(' ')[0])
  }

  for (const url of assets) {
    if (url.startsWith('/api/')) continue
    const res = await fetch(origin + url, { redirect: 'follow' })
    if (res.status !== 200) failures.push(`asset ${url} -> ${res.status}`)
    await res.arrayBuffer()
  }

  const enquiry = new FormData()
  for (const [k, v] of Object.entries({ first: 'Smoke', last: 'Test', email: 'smoke@example.org', company: 'Test Co', message: 'Synthetic enquiry from smoke test' })) enquiry.set(k, v)
  const e = await fetch(origin + '/api/enquiries', { method: 'POST', body: enquiry, headers: { Origin: origin, 'X-HRV-Form': '1' } })
  assert.equal(e.status, 201, 'enquiry submission')
  const { reference: eRef } = await e.json()
  assert.equal(JSON.parse(await readFile(join(inbox, eRef, 'details.json'), 'utf8')).name, 'Smoke Test')

  const pdf = await readFile(join(bundle, 'dist', 'media', 'investor_relations', 'CSR_Policy_Updated_HRV_2026.pdf'))
  const application = new FormData()
  for (const [k, v] of Object.entries({ name: 'Smoke Test', email: 'smoke@example.org', city: 'Hyderabad', message: 'Synthetic application', role: 'hr-specialist', consent: 'on' })) application.set(k, v)
  application.set('resume', new Blob([pdf], { type: 'application/pdf' }), 'resume.pdf')
  const a = await fetch(origin + '/api/applications', { method: 'POST', body: application, headers: { Origin: origin, 'X-HRV-Form': '1' } })
  assert.equal(a.status, 201, 'application submission')
  const { reference: aRef } = await a.json()
  assert.deepEqual(await readFile(join(inbox, aRef, 'resume.pdf')), pdf)
  assert.equal((await readdir(inbox)).length, 2)

  for (const legacyRoute of ['/brand/', '/partnerships/', '/nhg-pharma/', '/phatebo/', '/terms-and-privacy-policy/', '/our-stories/']) {
    const r = await fetch(origin + legacyRoute)
    if (r.status !== 200) failures.push(`legacy ${legacyRoute} -> ${r.status}`)
  }

  const home = await (await fetch(origin + '/')).text()
  if (!home.includes('class="vswitch"')) failures.push('version switcher missing on redesign')
  for (const [kit, scope] of [['/v2', 's2'], ['/v3', 'a3']]) {
    for (const route of ['/', '/about-us/', '/products/', '/contact-us/', '/careers/', '/newsroom/']) {
      const r = await fetch(origin + kit + route)
      const html = await r.text()
      if (r.status !== 200) failures.push(`${kit}${route} -> ${r.status}`)
      else if (!html.includes('class="vswitch"') || !html.includes(`class="${scope} `)) failures.push(`${kit}${route} missing switcher or ${scope} scope`)
    }
    const miss = await fetch(origin + kit + '/no-such-page/', { redirect: 'manual' })
    if (miss.headers.get('location') !== kit + '/') failures.push(`${kit} fallback redirect`)
  }
  for (const route of ['/existing/', '/existing/about-us/', '/existing/careers/', '/existing/newsroom/', '/enhanced/', '/enhanced/about-us/', '/enhanced/products/']) {
    const r = await fetch(origin + route)
    const html = await r.text()
    if (r.status !== 200 || !html.includes('/version-switch.js')) failures.push(`legacy copy ${route} -> ${r.status}`)
    if (route.startsWith('/enhanced/') && !html.includes('/enhance.css')) failures.push(`enhance.css missing on ${route}`)
    for (const [, url] of html.matchAll(/(?:href|src)="(\/(?:existing|enhanced)\/assets\/[^"#?]*)/g)) {
      const a = await fetch(origin + url)
      if (a.status !== 200) failures.push(`existing asset ${url} -> ${a.status}`)
      await a.arrayBuffer()
    }
  }
  if ((await fetch(origin + '/existing/no-such-page/', { redirect: 'manual' })).headers.get('location') !== '/existing/') failures.push('existing fallback redirect')

  if (failures.length) {
    console.error(failures.join('\n'))
    process.exitCode = 1
  }
  console.log(`site: ${pages.length} pages, ${assets.size} assets checked, forms OK${failures.length ? `, ${failures.length} failures` : ''}`)
} finally {
  app.kill()
  await rm(inbox, { recursive: true, force: true })
}
