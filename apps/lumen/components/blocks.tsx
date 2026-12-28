import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Item } from '@hrv/core/content'
import type { ImageName } from '@hrv/core/images'
import { CircularText, ExpandMedia, Reveal, SplitReveal, Stagger } from '@hrv/core/motion'
import { EnquiryForm, Picture, Magnetic } from '@hrv/core/ui'

import { Arrow } from './Arrow'

export { Arrow }

export function PageHero({ kicker, title, lead, image, children }: { kicker: string; title: string; lead?: string; image?: ImageName; children?: ReactNode }) {
  return (
    <>
      <section className="page-hero wrap">
        <span className="kicker">{kicker}</span>
        <SplitReveal as="h1" className={title.length > 60 ? 'h1 is-long' : 'h1'} onScroll={false} by="lines">
          {title}
        </SplitReveal>
        {lead || children ? (
          <Reveal className="page-hero-foot" y={24}>
            {lead ? <p className="lead">{lead}</p> : null}
            {children}
          </Reveal>
        ) : null}
      </section>
      {image ? (
        <ExpandMedia className="page-media">
          <Picture name={image} priority sizes="100vw" />
        </ExpandMedia>
      ) : null}
    </>
  )
}

export function Head({ kicker, title, lead, id }: { kicker?: string; title: string; lead?: string; id?: string }) {
  return (
    <div className="sec-head">
      <div>
        {kicker ? <span className="kicker">{kicker}</span> : null}
        <SplitReveal as="h2" id={id} className="h2" by="lines">
          {title}
        </SplitReveal>
      </div>
      {lead ? <p className="lead">{lead}</p> : null}
    </div>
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
      <div className="cta-row">
        <div className="cta-actions">
          <Magnetic href={href} className="btn btn-orange" external={href.startsWith('mailto:')}>
            {label}
          </Magnetic>
          {note ? <p className="body">{note}</p> : null}
        </div>
        <Magnetic href={href} className="cta-badge" strength={0.4} external={href.startsWith('mailto:')}>
          <span className="sr-only">{label}</span>
          <CircularText text="HRV Pharma · The Elements For Life · " size={150}>
            <span className="cta-badge-core">
              <Arrow />
            </span>
          </CircularText>
        </Magnetic>
      </div>
    </section>
  )
}

const cardArt: Record<string, ImageName> = { 'HRV Pharma': 'atriumLobby', 'NHG Pharma': 'amberFacade', 'Phatebo GmbH': 'hamburgPort' }

export function Cards({ items }: { items: Item[] }) {
  return (
    <Stagger className="cards-2">
      {items.map((c) => {
        const art = cardArt[c.title]
        return (
          <Link key={c.title} href={c.href ?? '#'} className={art ? 'card has-art' : 'card'} data-tilt="4" data-cursor="View">
            {art ? <Picture className="card-art" name={art} sizes="(min-width: 760px) 50vw, 100vw" alt="" /> : null}
            <h3 className="h3">{c.title}</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 24 }}>
              <p className="body">{c.text}</p>
              <span className="card-arrow">
                <Arrow />
              </span>
            </div>
          </Link>
        )
      })}
    </Stagger>
  )
}

export function Enquiry({ title, text, topic }: { title: string; text: string; topic: string }) {
  return (
    <section id="enquire" className="section wrap split" aria-labelledby="enquire-title">
      <div className="stack">
        <SplitReveal as="h2" id="enquire-title" className="h2" by="lines">
          {title}
        </SplitReveal>
        <p className="lead">{text}</p>
      </div>
      <Reveal className="form-panel">
        <EnquiryForm topic={topic} />
      </Reveal>
    </section>
  )
}
