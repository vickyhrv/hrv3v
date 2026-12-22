import Link from 'next/link'
import { company, footerNav } from '@hrv/core/content'
import { LocalTime } from '@hrv/core/ui'
import { hubs, inKit } from '../content'
import { Arrow, Btn, href, Wrap } from './ui'

export function Footer() {
  return (
    <footer className="foot">
      <Wrap>
        <div className="cta">
          <div>
            <p className="k">Next step</p>
            <h2>
              Name the molecule. <span>We file it at two sites.</span>
            </h2>
          </div>
          <Btn to={href('/contact-us/')}>
            Start a conversation <Arrow />
          </Btn>
        </div>
        <div className="grid">
          <div className="cell brand">
            {/* eslint-disable-next-line @next/next/no-img-element -- official raster logo */}
            <img src="/brand/hrv-mark.png" alt="HRV" width={80} height={28} />
            <p>
              {company.legal}. {company.address}
            </p>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} aria-label={col.title} className="cell">
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>{inKit(l.href) ? <Link href={href(l.href)}>{l.label}</Link> : <a href={l.href}>{l.label}</a>}</li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="cell">
            <h3>Hub time</h3>
            <ul>
              {hubs.map((o) => (
                <li key={o.city} className="office">
                  <span>{o.city}</span>
                  <LocalTime tz={o.tz} />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="bottom">
          <p>
            © {company.year} {company.legal} · {company.tagline}
          </p>
          <p>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={company.phoneHref}>{company.phone}</a>
          </p>
        </div>
      </Wrap>
      <div className="flag" aria-hidden="true" />
    </footer>
  )
}
