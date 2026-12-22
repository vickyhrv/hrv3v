import type { Metadata } from 'next'
import { leadership } from '@hrv/core/content'
import type { ImageName } from '@hrv/core/images'
import { Stagger } from '@hrv/core/motion'
import { Picture } from '@hrv/core/ui'
import { PageHero, CtaEnd } from '@/components/blocks'

export const metadata: Metadata = { title: 'Leadership', description: leadership.title }

export default function LeadershipPage() {
  const [lead, ...board] = leadership.people
  return (
    <>
      <PageHero kicker="Leadership" title={leadership.title} lead={leadership.intro} />
      <section className="section-tight wrap">
        <Stagger className="people">
          <article className="person is-lead">
            <div className="photo">
              <Picture name={lead.image as ImageName} sizes="(min-width: 900px) 33vw, 100vw" priority />
            </div>
            <div>
              <h3 className="h2">{lead.name}</h3>
              <p className="lead" style={{ marginTop: 12 }}>
                Founder and {lead.role}
              </p>
            </div>
          </article>
          {board.map((p) => (
            <article key={p.name} className="person">
              <div className="photo">
                <Picture name={p.image as ImageName} sizes="(min-width: 900px) 33vw, 50vw" />
              </div>
              <h3>{p.name}</h3>
              <p>{p.role}</p>
            </article>
          ))}
        </Stagger>
      </section>
      <CtaEnd title="Corporate governance and filings." href="/investor-relations/" label="View investor documents" />
    </>
  )
}
