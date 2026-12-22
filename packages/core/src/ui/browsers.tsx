'use client'

import Link from 'next/link'
import { useDeferredValue, useMemo, useState } from 'react'
import type { Product, Role } from '../content/types'

const categories = ['All', 'APIs', 'IV therapy', 'Pellets'] as const

export function ProductBrowser({ products, enquireHref = '/contact-us/' }: { products: Product[]; enquireHref?: string }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<(typeof categories)[number]>('All')
  const q = useDeferredValue(query.trim().toLowerCase())
  const list = useMemo(
    () => products.filter((p) => (category === 'All' || p.category === category) && p.name.toLowerCase().includes(q)),
    [products, category, q],
  )

  return (
    <div className="browser">
      <div className="browser-controls">
        <label className="search">
          <span className="sr-only">Search products</span>
          <input type="search" placeholder="Search by molecule" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <div className="chips" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <p className="browser-count" aria-live="polite">
        {list.length} {list.length === 1 ? 'product' : 'products'}
      </p>
      {list.length ? (
        <ul className="product-grid">
          {list.map((p) => (
            <li key={p.name} className="product-card">
              <span className="product-cat">{p.category}</span>
              <span className="product-name">{p.name}</span>
              <Link className="product-link" href={`${enquireHref}?product=${encodeURIComponent(p.name)}`} aria-label={`Ask about ${p.name}`}>
                Ask about this product
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty">
          No product matches “{query}”. <Link href={enquireHref}>Ask us about it</Link>: we may be able to source it.
        </p>
      )}
    </div>
  )
}

export function RoleBrowser({ roles, base = '' }: { roles: Role[]; base?: string }) {
  const departments = useMemo(() => ['All teams', ...new Set(roles.map((r) => r.department))], [roles])
  const [dept, setDept] = useState('All teams')
  const list = dept === 'All teams' ? roles : roles.filter((r) => r.department === dept)

  return (
    <div className="browser">
      <div className="chips" role="group" aria-label="Filter by team">
        {departments.map((d) => (
          <button key={d} type="button" className="chip" aria-pressed={dept === d} onClick={() => setDept(d)}>
            {d}
          </button>
        ))}
      </div>
      <p className="browser-count" aria-live="polite">
        {list.length} open {list.length === 1 ? 'position' : 'positions'}
      </p>
      <ul className="role-list">
        {list.map((r) => (
          <li key={r.slug}>
            <Link href={`${base}/careers/roles/${r.slug}/`} className="role-row">
              <span className="role-title">{r.title}</span>
              <span className="role-dept">{r.department}</span>
              <span className="role-loc">{r.location}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
