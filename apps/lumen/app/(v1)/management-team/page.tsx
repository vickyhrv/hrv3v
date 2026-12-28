import type { Metadata } from 'next'
import { leadership } from '@hrv/core/content'
import { PageHero, CtaEnd } from '@/components/blocks'
import { Portraits } from '@/components/showcase'

export const metadata: Metadata = { title: 'Leadership', description: leadership.title }

export default function LeadershipPage() {
  return (
    <>
      <PageHero kicker="Leadership" title={leadership.title} lead={leadership.intro} />
      <section className="section-tight wrap" aria-label="Board of directors">
        <Portraits people={leadership.people} />
      </section>
      <CtaEnd title="Corporate governance and filings." href="/investor-relations/" label="View investor documents" />
    </>
  )
}
