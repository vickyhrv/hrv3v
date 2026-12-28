import type { Metadata } from 'next'
import type { Item } from '@hrv/core/content'
import { ScrubText, SplitReveal } from '@hrv/core/motion'
import { Enquiry, Head, PageHero } from '@/components/blocks'
import { ScrollStory } from '@/components/interactive'

export const metadata: Metadata = { title: 'Partnerships', description: 'Bring a product and a market to the table. Together we can decide whether your site is the right fit.' }

const steps: Item[] = [
  { title: 'Product fit', text: 'Tell us what you make, the batch sizes you run and which markets you already supply. We compare that experience with customer requirements.' },
  { title: 'Site review', text: 'Our teams review quality systems, inspection history and technical records together. We agree on gaps to address before proceeding.' },
  { title: 'Filing plan', text: 'We assign responsibility for the dossier, supporting data and future changes. Both teams know who will respond when an authority asks a question.' },
  { title: 'Supply agreement', text: 'We set out volumes, release responsibilities and delivery expectations before planning commercial batches.' },
]

export default function PartnershipsPage() {
  return (
    <>
      <PageHero kicker="Partnerships" title="Work with HRV" lead="Bring a product and a market to the table. Together we can decide whether your site is the right fit." image="partnerHandshake">
        <div className="hero-actions">
          <a href="#enquire" className="btn btn-primary">
            Introduce your site <span className="dot" aria-hidden="true" />
          </a>
        </div>
      </PageHero>
      <section className="section wrap split">
        <SplitReveal as="h2" className="h2" by="lines">
          A partnership begins with one product.
        </SplitReveal>
        <ScrubText className="fire-text" text="A manufacturer may have capacity and a buyer may have demand. Before either side commits, HRV checks whether the site can meet the requirements of the market." />
      </section>
      <section className="section-tight wrap" aria-labelledby="steps-title">
        <Head kicker="How it starts" id="steps-title" title="Four steps to a shared plan." />
        <ScrollStory steps={steps} images={['dealMeeting', 'digitalPipette', 'supplyContract', 'reeferTerminal']} />
      </section>
      <Enquiry title="Introduce your manufacturing site." text="Tell us what you make and which markets you supply. Our team will get back to you." topic="Partnerships" />
    </>
  )
}
