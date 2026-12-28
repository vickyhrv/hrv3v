import type { Metadata } from 'next'
import { about, type Item } from '@hrv/core/content'
import { ScrubText, SplitReveal } from '@hrv/core/motion'
import { LocalTime } from '@hrv/core/ui'
import { Cards, Enquiry, Head, PageHero } from '@/components/blocks'
import { RouteLine } from '@/components/showcase'

export const metadata: Metadata = { title: 'Phatebo GmbH', description: 'Clinical trial supply in Europe from Hilzingen, Germany.' }

const stops: Item[] = [
  { title: 'Comparator medicines', text: 'Phatebo sources medicines for clinical trials, including comparators.' },
  { title: 'Study timelines', text: 'Our team plans supply around the timelines of your study.' },
  { title: 'Distribution', text: 'Medicines are distributed across European markets from Hilzingen, Germany.' },
]

export default function PhateboPage() {
  return (
    <>
      <PageHero kicker="HRV Group" title="Phatebo GmbH" lead="Clinical trial supply in Europe" image="euPharmacy">
        <p className="hero-clock">
          <span className="pulse" aria-hidden="true" />
          Hilzingen, Germany · <LocalTime tz="Europe/Berlin" className="num" />
        </p>
      </PageHero>
      <section className="section wrap split">
        <SplitReveal as="h2" className="h2" by="lines">
          From Hilzingen to Europe.
        </SplitReveal>
        <ScrubText className="fire-text" text="Based in Hilzingen, Germany, Phatebo sources and distributes medicines for clinical trials. Our team can discuss comparator medicines, study timelines and distribution requirements across European markets." />
      </section>
      <section className="section-tight wrap" aria-labelledby="route-title">
        <Head kicker="Clinical supply" id="route-title" title="Keeping trials supplied." />
        <RouteLine stops={stops} />
      </section>
      <section className="section-tight wrap">
        <Head title="Also in the HRV Group" />
        <Cards items={[{ title: 'HRV Pharma', text: 'The IP-led pharma company at the centre of the group.', href: '/about-us/' }, about.subsidiaries[0]]} />
      </section>
      <Enquiry title="Talk to our team" text="Tell us about your study, comparator medicines and distribution needs." topic="Phatebo GmbH" />
    </>
  )
}
