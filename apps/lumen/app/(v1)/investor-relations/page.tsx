import type { Metadata } from 'next'
import { investors } from '@hrv/core/content'
import { PageHero, ItemList, CtaEnd } from '@/components/blocks'

export const metadata: Metadata = { title: 'Investor relations', description: investors.title }

export default function InvestorsPage() {
  return (
    <>
      <PageHero kicker="Investor relations" title={investors.title} lead={investors.lead} image="towers" />
      <section className="section wrap">
        <h2 className="h2" style={{ marginBottom: 40 }}>
          Company records
        </h2>
        <ItemList items={investors.documents} />
      </section>
      <CtaEnd title="Looking for a specific filing?" href="/contact-us/" label="Request a document" />
    </>
  )
}
