import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Item } from '@hrv/core/content'
import type { ImageName } from '@hrv/core/images'
import { SplitReveal, Stagger, ImageReveal, Parallax } from '@hrv/core/motion'
import { Picture, Magnetic } from '@hrv/core/ui'

export function Arrow({ external = false }: { external?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {external ? <path d="M5 11L11 5M11 5H6M11 5V10" stroke="currentColor" strokeWidth="1.5" /> : <path d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5" stroke="currentColor" strokeWidth="1.5" />}
    </svg>
  )
}

export function PageHero({ kicker, title, lead, image, children }: { kicker: string; title: string; lead?: string; image?: ImageName; children?: ReactNode }) {
  return (
    <>
      <section className="page-hero wrap">
        <span className="kicker">{kicker}</span>
        <SplitReveal as="h1" className="h1" onScroll={false} by="lines">
          {title}
        </SplitReveal>
        {lead ? <p className="lead">{lead}</p> : null}
        {children}
      </section>
      {image ? (
        <ImageReveal className="page-media" from="center">
          <Parallax amount={10} style={{ height: '100%' }}>
            <Picture name={image} priority sizes="100vw" />
          </Parallax>
        </ImageReveal>
      ) : null}
    </>
  )
}

/** Numbered markers only when the items are a real sequence. */
export function ItemList({ items, numbered = false }: { items: Item[]; numbered?: boolean }) {
  return (
    <Stagger as="ul" className="list">
      {items.map((item, i) => {
        const inner = (
          <>
            {numbered ? <span className="idx num">{String(i + 1).padStart(2, '0')}</span> : null}
            <h3 className="h3">{item.title}</h3>
            <p className="body">{item.text}</p>
            <span className="go">{item.href ? <span className="card-arrow"><Arrow external={item.external} /></span> : null}</span>
          </>
        )
        const cls = `list-row${numbered ? '' : ' no-idx'}`
        return (
          <li key={item.title}>
            {item.href ? (
              item.external ? (
                <a className={cls} href={item.href} target={item.href.endsWith('.pdf') ? '_blank' : undefined} rel="noopener">
                  {inner}
                </a>
              ) : (
                <Link className={cls} href={item.href}>
                  {inner}
                </Link>
              )
            ) : (
              <div className={cls}>{inner}</div>
            )}
          </li>
        )
      })}
    </Stagger>
  )
}

export function CtaEnd({ title, href, label, note }: { title: string; href: string; label: string; note?: string }) {
  return (
    <section className="section wrap cta-end">
      <SplitReveal as="h2" className="display" by="words">
        {title}
      </SplitReveal>
      <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap', marginTop: 48 }}>
        <Magnetic href={href} className="btn btn-orange" external={href.startsWith('mailto:')}>
          {label}
        </Magnetic>
        {note ? <p className="body">{note}</p> : null}
      </div>
    </section>
  )
}

export function Cards({ items }: { items: Item[] }) {
  return (
    <Stagger className="cards-2">
      {items.map((c) => (
        <Link key={c.title} href={c.href ?? '#'} className="card">
          <h3 className="h3">{c.title}</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 24 }}>
            <p className="body">{c.text}</p>
            <span className="card-arrow">
              <Arrow />
            </span>
          </div>
        </Link>
      ))}
    </Stagger>
  )
}
