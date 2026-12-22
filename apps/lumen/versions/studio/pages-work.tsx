import { company, contact, home, products, productsPage, services } from '@hrv/core/content'
import { Lottie, Parallax, Reveal, ScrubWords } from '@hrv/core/motion'
import { EnquiryForm, LocalTime, Picture, ProductBrowser } from '@hrv/core/ui'
import { hubs, model, portfolio, process } from '../content'
import { PageHero } from './PageHero'
import { Display, Frame, href, It, Kicker, Lead, Pill, Section, Tag, Wrap } from './ui'

const ACCENT = '#EF5A24'
const INK = '#0E0E12'

export function StudioServices() {
  return (
    <>
      <PageHero index={2} eyebrow="Services" lines={['From', 'filing', <It key="i">to supply</It>]} body={services.lead} pill="sealing" image="cleanroom" />

      <Section tone="cream" labelledBy="s2-caps">
        <Wrap>
          <Display id="s2-caps" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', marginBottom: '3rem' }}>
            What we <It>do best</It>
          </Display>
          <Reveal as="ul" className="caps" y={60} stagger={0.1}>
            {services.steps.map((c, i) => (
              <li key={c.title} data-lottie-hover>
                <div className="top">
                  <span className="count">
                    {i + 1}/{services.steps.length}
                  </span>
                  <Lottie name={model[i % model.length].icon} accent={ACCENT} ink={INK} once size={64} />
                </div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </Reveal>
        </Wrap>
      </Section>

      <Section tone="paper" labelledBy="s2-principle">
        <Wrap>
          <div className="value-split">
            <Frame className="pic">
              <Parallax amount={8} style={{ position: 'absolute', inset: 0 }}>
                <Picture name="flask" sizes="(max-width: 860px) 92vw, 45vw" position="30% 50%" />
              </Parallax>
            </Frame>
            <div className="copy">
              <Kicker>Our principle</Kicker>
              <h2 id="s2-principle">{services.principle.title}</h2>
              <p>{services.principle.text}</p>
            </div>
          </div>
        </Wrap>
      </Section>

      <Section tone="ink" labelledBy="s2-process">
        <Wrap>
          <Kicker>Process</Kicker>
          <Display id="s2-process" style={{ margin: '1.5rem 0 3rem', fontSize: 'clamp(3rem, 9vw, 9rem)' }}>
            Five steps, <It>one team</It>
          </Display>
          <Reveal as="ol" className="steps" y={60} stagger={0.1}>
            {process.map((s) => (
              <li key={s.step}>
                <span className="n">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </Reveal>
        </Wrap>
      </Section>

      <Section tone="accent" labelledBy="s2-resp" className="pad-end">
        <Wrap>
          <div className="trust">
            <Kicker className="k-paper">Partnerships</Kicker>
            <h2 id="s2-resp">{home.partner.title}</h2>
            <ScrubWords className="scrub" dim={0.3}>
              {home.partner.text}
            </ScrubWords>
            <Pill to={href('/contact-us/')} on="ink">
              Work with us
            </Pill>
          </div>
        </Wrap>
      </Section>
    </>
  )
}

export function StudioProducts() {
  const tones = ['paper', 'cream', 'paper'] as const
  return (
    <>
      <PageHero index={3} eyebrow="Portfolio" lines={['APIs,', 'pellets', <It key="i">&amp; IV therapy</It>]} body={productsPage.lead} pill="blister" image="capsules" />

      {portfolio.slice(0, 3).map((p, i) => (
        <Section key={p.id} id={p.id} tone={tones[i]} labelledBy={`s2-${p.id}`} className="item">
          <Wrap>
            <div className="head">
              <span className="count">
                {i + 1}/3
              </span>
              <Tag>{p.tag}</Tag>
            </div>
            <h2 id={`s2-${p.id}`}>{p.title}</h2>
            <div className="grid">
              <Frame className="pic">
                <Parallax amount={8} style={{ position: 'absolute', inset: 0 }}>
                  <Picture name={p.image} sizes="(max-width: 860px) 92vw, 55vw" />
                </Parallax>
              </Frame>
              <div className="copy" data-lottie-hover>
                <Lottie name={p.icon} accent={ACCENT} ink={INK} once size={72} />
                <Lead>{p.body}</Lead>
                <Reveal as="ul" className="items" y={20} stagger={0.03}>
                  {p.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </Reveal>
                <Pill to={href(`/contact-us/?product=${encodeURIComponent(p.title)}`)} on="accent">
                  Request {p.tag === 'IV' ? 'IV therapy' : p.tag}
                </Pill>
              </div>
            </div>
          </Wrap>
        </Section>
      ))}

      <Section tone="ink" labelledBy="s2-find" className="pad-end">
        <Wrap>
          <Kicker>Search</Kicker>
          <Display id="s2-find" style={{ margin: '1.5rem 0 3rem', fontSize: 'clamp(3rem, 9vw, 9rem)' }}>
            Find a <It>molecule</It>
          </Display>
          <div className="finder">
            <ProductBrowser products={products} enquireHref={href('/contact-us/')} />
          </div>
          <p className="finder-note">{productsPage.cta}</p>
        </Wrap>
      </Section>
    </>
  )
}

export function StudioContact() {
  return (
    <>
      <PageHero index={10} eyebrow="Contact us" lines={['Let’s', 'talk', <It key="i">supply</It>]} body={contact.title} pill="colleagues" />
      <Section tone="cream" label="Enquiry" className="pad-end">
        <Wrap>
          <div className="contact-layout">
            <div className="card">
              <h2>
                Send an <It>enquiry</It>
              </h2>
              <p className="sub">Include the product, destination market and expected volume if you can. Required fields are marked.</p>
              <EnquiryForm className="form" />
            </div>
            <Reveal className="side" y={40}>
              <Frame className="pic">
                <Parallax amount={8} style={{ position: 'absolute', inset: 0 }}>
                  <Picture name="lobby" sizes="(max-width: 900px) 92vw, 40vw" />
                </Parallax>
              </Frame>
              <div className="direct">
                <Kicker className="k-paper">Head office</Kicker>
                <p>
                  {company.legal}, {company.address}
                </p>
                <a href={`mailto:${company.email}`}>{company.email}</a>
                <a href={company.phoneHref} className="phone">
                  {company.phone}
                </a>
              </div>
              <ul className="offices">
                {hubs.map((o, i) => (
                  <li key={o.city}>
                    <span className="count">
                      {i + 1}/{hubs.length}
                    </span>
                    <div>
                      <h3>{o.city}</h3>
                      <p>{o.role}</p>
                    </div>
                    <LocalTime tz={o.tz} />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Wrap>
      </Section>
    </>
  )
}
