// Extracts job roles and newsroom posts from the legacy static build into typed JSON.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'node-html-parser'

const dist = process.env.HRV_LEGACY_DIST || join(import.meta.dirname, '..', '..', 'hrv-ec2', 'dist')
const out = join(import.meta.dirname, '..', 'packages', 'core', 'src', 'content')
if (!existsSync(dist)) throw new Error(`Legacy build not found at ${dist}. Set HRV_LEGACY_DIST.`)

const page = (path) => parse(readFileSync(join(dist, path, 'index.html'), 'utf8'))
const text = (el) => (el?.text ?? '').replace(/\s+/g, ' ').trim()
const decode = (s) => parse(`<p>${s}</p>`).text

function prose(el) {
  if (!el) return ''
  el.querySelectorAll('img').forEach((img) => img.remove())
  return el.innerHTML.replace(/\s+/g, ' ').replace(/> </g, '><').trim()
}

const careers = page('careers')
const roleSlugs = [...new Set(careers.querySelectorAll('a[href^="/careers/roles/"]').map((a) => a.getAttribute('href').split('/')[3]).filter(Boolean))]

const roles = roleSlugs.map((slug) => {
  const doc = page(`careers/roles/${slug}`)
  const [department = '', location = '', type = ''] = text(doc.querySelector('.tag')).split('·').map((s) => s.trim())
  return {
    slug,
    title: text(doc.querySelector('h1')),
    department,
    location,
    type,
    summary: text(doc.querySelector('aside h2')),
    body: prose(doc.querySelector('.prose')),
  }
})

const news = page('newsroom')
const featured = [...new Set(news.querySelectorAll('a[href^="/newsroom/articles/"]').map((a) => a.getAttribute('href').split('/')[3]).filter(Boolean))].map((slug) => {
  const doc = page(`newsroom/articles/${slug}`)
  const standfirst = doc.querySelector('.standfirst')
  const image = doc.querySelector('.detail img')?.getAttribute('src') ?? null
  const summary = text(standfirst)
  standfirst?.remove()
  return {
    slug,
    kind: 'article',
    category: text(doc.querySelector('.tag')),
    title: text(doc.querySelector('h1')),
    date: null,
    summary,
    image,
    body: prose(doc.querySelector('.prose')),
  }
})

const archiveLinks = news.querySelectorAll('a[href^="/newsroom/post/"]')
const archive = archiveLinks.map((a) => {
  const slug = a.getAttribute('href').split('/')[3]
  const doc = page(`newsroom/post/${slug}`)
  const body = doc.querySelector('.prose')
  const first = body?.querySelector('p')
  return {
    slug,
    kind: 'post',
    category: 'News archive',
    title: decode(text(doc.querySelector('h1'))),
    date: text(doc.querySelector('.tag')) || null,
    summary: decode(text(first)).slice(0, 220),
    image: null,
    body: prose(body),
  }
})

const legacyPosts = readdirSync(join(dist, 'newsroom', 'post')).length
writeFileSync(join(out, 'roles.json'), JSON.stringify(roles, null, 2) + '\n')
writeFileSync(join(out, 'posts.json'), JSON.stringify([...featured, ...archive], null, 2) + '\n')
console.log(`roles: ${roles.length}, featured: ${featured.length}, archive: ${archive.length} (legacy folders: ${legacyPosts})`)
