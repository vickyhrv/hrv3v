import rolesData from './roles.json'
import postsData from './posts.json'
import legalData from './legal.json'
import type { Post, Role } from './types'

export * from './site'
export type * from './types'

export const roles = rolesData as Role[]
export const posts = postsData as Post[]
export const legal = legalData
export const featuredPosts = posts.filter((p) => p.kind === 'article')
export const archivePosts = posts.filter((p) => p.kind === 'post')

export const getRole = (slug: string) => roles.find((r) => r.slug === slug)
export const getPost = (slug: string, kind: Post['kind']) => posts.find((p) => p.slug === slug && p.kind === kind)

export const postHref = (p: Pick<Post, 'slug' | 'kind'>) =>
  p.kind === 'article' ? `/newsroom/articles/${p.slug}/` : `/newsroom/post/${p.slug}/`

export const departments = [...new Set(roles.map((r) => r.department))]

export function formatDate(iso: string | null) {
  if (!iso) return ''
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
}
