import type { Metadata } from 'next'
import { services } from '@hrv/core/content'
import { ScrubText } from '@hrv/core/motion'
import { PageHero, ItemList, CtaEnd } from '@/components/blocks'

export const metadata: Metadata = { title: 'Services', description: services.lead }

export default function ServicesPage() {
  return (
    <>
      <PageHero kicker="Services" title={services.title} lead={services.lead} image="cleanroom" />
      <section className="section wrap split">
        <h2 className="h2">{services.principle.title}</h2>
        <ScrubText className="fire-text" text={services.principle.text} />
      </section>
      <section className="section-tight wrap">
        <h2 className="h3" style={{ marginBottom: 24, color: 'var(--muted)' }}>
          How a product moves from filing to supply
        </h2>
        <ItemList items={services.steps} numbered />
      </section>
      <CtaEnd title="Which product are you planning for?" href="/products/" label="Browse our portfolio" />
    </>
  )
}
