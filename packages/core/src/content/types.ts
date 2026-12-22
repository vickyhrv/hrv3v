export type Role = {
  slug: string
  title: string
  department: string
  location: string
  type: string
  summary: string
  body: string
}

export type Post = {
  slug: string
  kind: 'article' | 'post'
  category: string
  title: string
  date: string | null
  summary: string
  image: string | null
  body: string
}

export type Link = { label: string; href: string; external?: boolean }

export type Item = { title: string; text: string; href?: string; external?: boolean }

export type Product = { name: string; category: 'APIs' | 'IV therapy' | 'Pellets' }

export type Person = { name: string; role: string; image: string; bio?: string }
