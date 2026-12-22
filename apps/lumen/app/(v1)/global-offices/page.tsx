import type { Metadata } from 'next'
import { offices, about, countries } from '@hrv/core/content'
import { Lottie } from '@hrv/core/motion'
import { Marquee } from '@hrv/core/ui'
import { PageHero, ItemList, Cards, CtaEnd } from '@/components/blocks'

export const metadata: Metadata = { title: 'Global offices', description: offices.title }

export default function OfficesPage() {
  return (
    <>
      <PageHero kicker="Global offices" title={offices.title} lead={offices.lead}>
        <Lottie name="network" className="lottie hero-lottie" label="Six presence points around a centre" accent="#F26A21" ink="#101214" />
      </PageHero>
      <Marquee items={countries} />
      <section className="section wrap">
        <ItemList items={offices.regions} />
      </section>
      <section className="section-tight wrap">
        <h2 className="h2" style={{ marginBottom: 40 }}>
          Our two subsidiaries
        </h2>
        <Cards items={about.subsidiaries} />
      </section>
      <CtaEnd title="Which market do you work in?" href="/contact-us/" label="Request an introduction" />
    </>
  )
}
