import type { Metadata } from 'next'
import { products, productsPage } from '@hrv/core/content'
import { ProductBrowser } from '@hrv/core/ui'
import { PageHero, CtaEnd } from '@/components/blocks'

export const metadata: Metadata = { title: 'Products', description: productsPage.lead }

export default function ProductsPage() {
  return (
    <>
      <PageHero kicker="Portfolio" title={productsPage.title} lead={productsPage.lead} image="capsules" />
      <section className="section wrap">
        <ProductBrowser products={products} />
      </section>
      <CtaEnd title={productsPage.cta} href="/contact-us/" label="Request the full portfolio" />
    </>
  )
}
