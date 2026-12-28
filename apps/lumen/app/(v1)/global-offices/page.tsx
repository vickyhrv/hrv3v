import type { Metadata } from 'next'
import { offices, about, countries } from '@hrv/core/content'
import { Marquee } from '@hrv/core/ui'
import { PageHero, ItemList, Cards, CtaEnd, Head } from '@/components/blocks'
import { OfficeMap } from '@/components/interactive'
import { BrandLottie } from '@/components/theme'

export const metadata: Metadata = { title: 'Global offices', description: offices.title }

export default function OfficesPage() {
  return (
    <>
      <PageHero kicker="Global offices" title={offices.title} lead={offices.lead}>
        <BrandLottie name="network" className="lottie hero-lottie" label="Six presence points around a centre" />
      </PageHero>
      <section className="wrap" aria-label="HRV office network">
        <OfficeMap />
      </section>
      <div className="section-tight">
        <Marquee items={countries} skew />
      </div>
      <section className="section-tight wrap" aria-labelledby="regions-title">
        <Head kicker="Regions" id="regions-title" title="Where to find us." />
        <ItemList items={offices.regions} />
      </section>
      <section className="section-tight wrap" aria-labelledby="subs-title">
        <Head id="subs-title" title="Our two subsidiaries" />
        <Cards items={about.subsidiaries} />
      </section>
      <CtaEnd title="Which market do you work in?" href="/contact-us/" label="Request an introduction" />
    </>
  )
}
