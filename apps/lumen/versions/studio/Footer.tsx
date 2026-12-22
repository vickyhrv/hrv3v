import Link from 'next/link'
import { company, footerNav } from '@hrv/core/content'
import { CircularText } from '@hrv/core/motion'
import { LocalTime } from '@hrv/core/ui'
import { hubs, inKit } from '../content'
import { href, It, Pill, Wrap } from './ui'

export function Footer() {
  return (
    <footer className="foot">
      <Wrap>
        <div className="top">
          <h2>
            Which molecule are you <It>planning</It> for?
          </h2>
          <CircularText text="Let’s talk ▪ Let’s talk ▪ Let’s talk ▪ " size={150} className="badge">
            {/* eslint-disable-next-line @next/next/no-img-element -- official raster mark */}
            <img src="/brand/hrv-mark.png" alt="" width={64} height={22} />
          </CircularText>
        </div>
        <div className="row">
          <p>Include the product and destination market so we can bring in the right team.</p>
          <Pill to={href('/contact-us/')} on="ink">
            Start a conversation
          </Pill>
        </div>
        <div className="grid">
          {footerNav.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>{inKit(l.href) ? <Link href={href(l.href)}>{l.label}</Link> : <a href={l.href}>{l.label}</a>}</li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h3>Hubs</h3>
            <ul>
              {hubs.map((o) => (
                <li key={o.city} className="office">
                  <span>{o.city}</span>
                  <LocalTime tz={o.tz} />
                </li>
              ))}
              <li>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <a href={company.phoneHref}>{company.phone}</a>
              </li>
            </ul>
          </div>
        </div>
      </Wrap>
      <p className="word" aria-hidden="true">
        HRV Pharma
      </p>
      <Wrap className="bottom">
        {/* eslint-disable-next-line @next/next/no-img-element -- official raster logo */}
        <img src="/brand/hrv-mark.png" alt="HRV" width={69} height={24} className="mono-logo" />
        <p>
          © {company.year} {company.legal} · {company.tagline}
        </p>
      </Wrap>
    </footer>
  )
}
