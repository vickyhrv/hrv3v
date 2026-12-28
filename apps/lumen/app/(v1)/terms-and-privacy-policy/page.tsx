import type { Metadata } from 'next'
import { legal } from '@hrv/core/content'

export const metadata: Metadata = { title: 'Terms and privacy', description: 'Privacy policy, terms of service, cookie policy and data protection statement of HRV Global Life Sciences.' }

export default function LegalPage() {
  return (
    <>
      <header className="page-hero wrap">
        <span className="kicker">Legal</span>
        <h1 className="h1">Terms and privacy</h1>
      </header>
      <div className="wrap legal">
        <nav className="legal-nav" aria-label="Policies">
          {legal.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.label}
            </a>
          ))}
        </nav>
        <div className="legal-body">
          {legal.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`}>
              <h2 id={`${s.id}-title`} className="h2">
                {s.title}
              </h2>
              <p className="meta">{s.effective}</p>
              <ul className="legal-toc">
                {s.links.map((l) => (
                  <li key={l.href}>
                    <a className="link" href={l.href}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="prose legal-prose" dangerouslySetInnerHTML={{ __html: s.html }} />
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
