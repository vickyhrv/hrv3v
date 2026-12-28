import type { Metadata } from 'next'
import type { Item } from '@hrv/core/content'
import { ScrubText, SplitReveal } from '@hrv/core/motion'
import { CtaEnd, Head, PageHero } from '@/components/blocks'
import { BrandValues } from '@/components/showcase'

export const metadata: Metadata = { title: 'Our brand', description: 'Meet Max and Luna, the macaws behind a more personal side of HRV.' }

const values: Item[] = [
  { title: 'Curiosity', text: 'A buyer asks for a second source. We want to understand what happened with the first, and what a better arrangement would need to protect.' },
  { title: 'Courage', text: 'Sometimes the most useful answer to a proposed launch date is a candid explanation of what still needs to happen.' },
  { title: 'Connection', text: 'A question raised at one site can matter to colleagues and customers several time zones away. It helps to know who is on the other end of the call.' },
]

export default function BrandPage() {
  return (
    <>
      <PageHero kicker="Our brand" title="Max & Luna" lead="Meet Max and Luna, the macaws behind a more personal side of HRV." />
      <section className="wrap" aria-labelledby="values-title">
        <h2 id="values-title" className="sr-only">
          What Max and Luna stand for
        </h2>
        <BrandValues values={values} />
      </section>
      <section className="section wrap split">
        <SplitReveal as="h2" className="h2" by="lines">
          Why a pair of macaws?
        </SplitReveal>
        <ScrubText className="fire-text" text="Max and Luna are part of HRV’s story. The pair bring a little colour to a business people usually encounter through product specifications, regulatory files and shipping records." />
      </section>
      <section className="section-tight wrap" aria-labelledby="all-values">
        <Head id="all-values" title="Three values in practice." />
        <ul className="values">
          {values.map((v, i) => (
            <li key={v.title} data-tilt="4">
              <span className="kicker num">0{i + 1}</span>
              <h3 className="h3">{v.title}</h3>
              <p className="body">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <CtaEnd title="Meet the people behind HRV." href="/people-and-culture/" label="People and culture" />
    </>
  )
}
