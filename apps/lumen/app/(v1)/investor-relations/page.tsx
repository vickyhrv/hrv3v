import type { Metadata } from 'next'
import Link from 'next/link'
import { investors } from '@hrv/core/content'
import { Stagger } from '@hrv/core/motion'
import { Arrow, PageHero, CtaEnd, Head } from '@/components/blocks'

export const metadata: Metadata = { title: 'Investor relations', description: investors.title }

export default function InvestorsPage() {
  return (
    <>
      <PageHero kicker="Investor relations" title={investors.title} lead={investors.lead} image="towers" />
      <section className="section wrap" aria-labelledby="records-title">
        <Head kicker="Documents" id="records-title" title="Company records" />
        <Stagger as="ul" className="docs">
          {investors.documents.map((d, i) => {
            const href = d.href ?? '#'
            const pdf = href.endsWith('.pdf')
            const inner = (
              <>
                <span className="doc-face doc-front">
                  <span className="doc-top">
                    <span className="kicker num">0{i + 1}</span>
                    <span className="doc-kind">{pdf ? 'PDF' : 'Page'}</span>
                  </span>
                  <span className="doc-sheet" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="h3">{d.title}</span>
                  <span className="body">{d.text}</span>
                </span>
                <span className="doc-face doc-back" aria-hidden="true">
                  <span className="h3">{d.title}</span>
                  <span className="doc-action">
                    {pdf ? 'Open PDF' : 'Meet the board'}
                    <span className="card-arrow">
                      <Arrow external={pdf} />
                    </span>
                  </span>
                </span>
              </>
            )
            return (
              <li key={d.title}>
                {pdf ? (
                  <a className="doc" href={href} target="_blank" rel="noopener" data-cursor="Open">
                    <span className="doc-inner">{inner}</span>
                  </a>
                ) : (
                  <Link className="doc" href={href} data-cursor="View">
                    <span className="doc-inner">{inner}</span>
                  </Link>
                )}
              </li>
            )
          })}
        </Stagger>
      </section>
      <CtaEnd title="Looking for a specific filing?" href="/contact-us/" label="Request a document" />
    </>
  )
}
