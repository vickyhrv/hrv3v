import Link from 'next/link'
import { company, footerNav } from '@hrv/core/content'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-cols">
          <div>
            <p className="h2" style={{ color: '#fff', maxWidth: '14ch' }}>
              One team from the first filing to the finished product.
            </p>
            <p className="lead" style={{ marginTop: 24 }}>
              <a className="link" href={`mailto:${company.email}`} style={{ color: 'var(--hrv-orange-soft)' }}>
                {company.email}
              </a>
              <br />
              <a href={company.phoneHref}>{company.phone}</a>
            </p>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-word" aria-hidden="true">
          HRV
        </p>
        <div className="footer-base">
          <span>
            © {company.year} {company.legal}
          </span>
          <span>{company.address}</span>
          <span>{company.tagline}</span>
        </div>
      </div>
    </footer>
  )
}
