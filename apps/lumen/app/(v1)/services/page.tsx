import type { Metadata } from 'next'
import { services } from '@hrv/core/content'
import { ScrubText, SplitReveal } from '@hrv/core/motion'
import { PageHero, CtaEnd } from '@/components/blocks'
import { CapsulePath, Hotspots } from '@/components/interactive'
import { quality } from '@/versions/content'

export const metadata: Metadata = { title: 'Services', description: services.lead }

export default function ServicesPage() {
  return (
    <>
      <PageHero kicker="Services" title={services.title} lead={services.lead} image="cleanroomWalk" />
      <section className="section wrap split">
        <SplitReveal as="h2" className="h2" by="lines">
          {services.principle.title}
        </SplitReveal>
        <ScrubText className="fire-text" text={services.principle.text} />
      </section>
      <CapsulePath
        id="path-title"
        kicker="Process"
        title="Five checkpoints to supply."
        lead="How a product moves from filing to supply, with one team answering for every step."
        steps={services.steps}
        images={['strategyRoom', 'modernHall', 'chemistsReview', 'microscopeLab', 'logisticsHub']}
      />
      <Hotspots
        id="quality-title"
        kicker={quality.eyebrow}
        title="Behind every batch."
        image="precision"
        points={quality.points.map((p) => ({ title: p.title, text: p.body }))}
        spots={[
          [40, 22],
          [74, 46],
          [50, 84],
        ]}
      />
      <CtaEnd title="Which product are you planning for?" href="/products/" label="Browse our portfolio" />
    </>
  )
}
