import type { Metadata } from 'next'
import { about } from '@hrv/core/content'
import { ScrubText, SplitReveal } from '@hrv/core/motion'
import { Marquee } from '@hrv/core/ui'
import { Cards, Enquiry, Head, PageHero } from '@/components/blocks'
import { Mosaic } from '@/components/showcase'

export const metadata: Metadata = { title: 'NHG Pharma', description: 'Active ingredients and advanced intermediates from New Horizon Global Pharma.' }

export default function NhgPage() {
  return (
    <>
      <PageHero kicker="HRV Group" title="NHG Pharma" lead="Active ingredients and advanced intermediates" image="condenserBank" />
      <section className="section wrap split">
        <SplitReveal as="h2" className="h2" by="lines">
          New Horizon Global Pharma
        </SplitReveal>
        <ScrubText className="fire-text" text="New Horizon Global Pharma manufactures and exports active pharmaceutical ingredients and the intermediates used to produce them. For a sourcing enquiry, share the molecule, target market and expected volumes with our team." />
      </section>
      <Marquee items={['Active ingredients', 'Advanced intermediates', 'Manufacturing', 'Export']} skew />
      <section className="section wrap" aria-label="NHG Pharma in pictures">
        <Mosaic
          tiles={[
            { image: 'analyticalPipette', label: 'Active ingredients' },
            { image: 'apiSynthesis', label: 'Advanced intermediates' },
            { image: 'scienceTeam', label: 'The HRV and NHG team' },
            { image: 'airFreight', label: 'Export' },
          ]}
        />
      </section>
      <section className="section-tight wrap">
        <Head title="Also in the HRV Group" />
        <Cards items={[{ title: 'HRV Pharma', text: 'The IP-led pharma company at the centre of the group.', href: '/about-us/' }, about.subsidiaries[1]]} />
      </section>
      <Enquiry title="Talk to our team" text="Share the molecule, target market and expected volumes." topic="NHG Pharma" />
    </>
  )
}
