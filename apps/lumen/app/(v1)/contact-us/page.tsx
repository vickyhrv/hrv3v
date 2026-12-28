import type { Metadata } from 'next'
import Link from 'next/link'
import { contact, company } from '@hrv/core/content'
import { Reveal, SplitReveal, Stagger, type LottieName } from '@hrv/core/motion'
import { EnquiryForm, LocalTime } from '@hrv/core/ui'
import { Arrow, PageHero } from '@/components/blocks'
import { BrandLottie } from '@/components/theme'

export const metadata: Metadata = { title: 'Contact us', description: contact.title }

const icons: LottieName[] = ['answer', 'batchCheck', 'network', 'twinSites']

export default function ContactPage() {
  return (
    <>
      <PageHero kicker="Contact us" title={contact.title} />
      <section className="wrap" aria-label="Ways to reach HRV">
        <Stagger as="ul" className="channels">
          {contact.channels.map((c, i) => {
            const href = c.href ?? '#'
            const inner = (
              <>
                <BrandLottie name={icons[i % icons.length]} className="lottie" once={icons[i] !== 'twinSites'} size={64} />
                <span className="channel-copy">
                  <span className="h3">{c.title}</span>
                  <span className="body">{c.text}</span>
                </span>
                <span className="card-arrow">
                  <Arrow external={c.external} />
                </span>
              </>
            )
            return (
              <li key={c.title}>
                {c.external ? (
                  <a className="channel" href={href} data-tilt="5" data-lottie-hover>
                    {inner}
                  </a>
                ) : (
                  <Link className="channel" href={href} data-tilt="5" data-lottie-hover>
                    {inner}
                  </Link>
                )}
              </li>
            )
          })}
        </Stagger>
      </section>
      <section className="section-tight wrap split" aria-labelledby="enquiry-title">
        <div className="stack office-card">
          <span className="kicker">Head office</span>
          <h2 className="h3">{company.legal}</h2>
          <p className="body">{company.address}</p>
          <p className="office-time">
            <LocalTime tz="Asia/Kolkata" className="num" />
            <span>Local time in Hyderabad</span>
          </p>
        </div>
        <Reveal className="form-panel">
          <SplitReveal as="h2" id="enquiry-title" className="h2 form-title" by="lines">
            Write an enquiry
          </SplitReveal>
          <EnquiryForm />
        </Reveal>
      </section>
    </>
  )
}
