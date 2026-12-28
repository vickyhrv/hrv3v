import type { Metadata } from 'next'
import { products, productsPage } from '@hrv/core/content'
import { Marquee } from '@hrv/core/ui'
import { PageHero, CtaEnd } from '@/components/blocks'
import { Catalogue } from '@/components/interactive'

export const metadata: Metadata = { title: 'Products', description: productsPage.lead }

export default function ProductsPage() {
  return (
    <>
      <PageHero kicker="Portfolio" title={productsPage.title} lead={productsPage.lead} image="tablets" />
      <Marquee items={products.slice(0, 10).map((p) => p.name)} duration={50} skew />
      <section className="section-tight wrap" aria-label="Product catalogue">
        <Catalogue products={products} />
      </section>
      <CtaEnd title={productsPage.cta} href="/contact-us/" label="Request the full portfolio" />
    </>
  )
}
