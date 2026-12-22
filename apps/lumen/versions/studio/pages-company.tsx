import Link from 'next/link'
import { about, countries, culture, home, investors, leadership, offices } from '@hrv/core/content'
import type { ImageName } from '@hrv/core/images'
import { HoverPreview, Lottie, Parallax, Reveal, ScrubWords } from '@hrv/core/motion'
import { LocalTime, Marquee, Picture } from '@hrv/core/ui'
import { hubs, inKit, model } from '../content'
import { Journey } from './Journey'
import { PageHero } from './PageHero'
import { Arrow, Display, Frame, href, It, Kicker, Lead, Pill, Section, Tag, Wrap } from './ui'

const ACCENT = '#EF5A24'
const INK = '#0E0E12'
const link = (path: string) => (inKit(path) ? href(path) : path)

export function StudioAbout() {
  return (
    <>
      <PageHero index={1} eyebrow="About HRV Pharma" lines={['Connecting', 'makers', <It key="i">with markets</It>]} body={about.title} pill="precision" image="chemist" />

      <Section tone="cream" labelledBy="s2-story">
        <Wrap>
          <div className="story">
            <Kicker>{about.question}</Kicker>
            <Display id="s2-story" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)' }}>
              One team, <It>one answer</It>
            </Display>
            <div className="cols">
              <p>{about.answer}</p>
              <p>{home.model.title} {home.model.lead}</p>
            </div>
            <ul className="tags" aria-label="Where we work">
              {countries.map((c) => (
                <li key={c}>
                  <Tag>{c}</Tag>
                </li>
              ))}
            </ul>
          </div>
        </Wrap>
      </Section>

      <Section tone="accent" labelledBy="s2-trust">
        <Wrap>
          <div className="trust">
            <Kicker className="k-paper">The model</Kicker>
            <h2 id="s2-trust">{home.model.title}</h2>
            <ScrubWords className="scrub" dim={0.3}>
              {about.pillars[0].text}
            </ScrubWords>
          </div>
        </Wrap>
      </Section>

      <Journey />

      <Section tone="cream" labelledBy="s2-pillars">
        <Wrap>
          <Display id="s2-pillars" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', marginBottom: '3rem' }}>
            Four <It>pillars</It>
          </Display>
          <Reveal as="ul" className="values" y={60}>
            {about.pillars.map((p, i) => (
              <li key={p.title} data-lottie-hover>
                <span className="count">
                  {i + 1}/{about.pillars.length}
                </span>
                <Lottie name={model[i].icon} accent={ACCENT} ink={INK} once size={84} />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                {p.href ? (
                  <Link href={link(p.href)} className="more">
                    Read more <Arrow />
                  </Link>
                ) : null}
              </li>
            ))}
          </Reveal>
        </Wrap>
      </Section>

      <Section tone="paper" labelledBy="s2-macaws">
        <Wrap>
          <div className="value-split">
            <Frame className="pic white">
              <Picture name="macaws" sizes="(max-width: 860px) 92vw, 45vw" style={{ background: '#fff' }} />
            </Frame>
            <div className="copy">
              <Kicker>Our identity</Kicker>
              <h2 id="s2-macaws">{about.macaws.title}</h2>
              <p>{about.macaws.text}</p>
            </div>
          </div>
        </Wrap>
      </Section>

      <Section tone="hot" labelledBy="s2-group" className="pad-end">
        <Wrap>
          <div className="mission">
            <Kicker className="k-ink">The HRV Group</Kicker>
            <h2 id="s2-group">Two subsidiaries, one group</h2>
            <ul className="mlist">
              {about.subsidiaries.map((s) => (
                <li key={s.title}>
                  <a href={s.href}>
                    <strong>{s.title}</strong>
                    <span>{s.text}</span>
                    <Arrow />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Wrap>
      </Section>
    </>
  )
}

export function StudioLeadership() {
  const [lead, ...board] = leadership.people
  return (
    <>
      <PageHero index={7} eyebrow="Leadership" lines={['The people', 'behind', <It key="i">HRV</It>]} body={leadership.intro} pill="hari-kiran-chereddi" />
      <Section tone="cream" label="Board of directors" className="pad-end">
        <Wrap>
          <div className="people">
            <article className="person lead-person">
              <Frame className="ph">
                <Picture name={lead.image as ImageName} sizes="(max-width: 860px) 92vw, 40vw" priority />
              </Frame>
              <div>
                <Kicker>Founder</Kicker>
                <h2>{lead.name}</h2>
                <p>Founder and {lead.role}</p>
                <p className="muted">{leadership.title}</p>
              </div>
            </article>
            <Reveal as="ul" className="board" y={50}>
              {board.map((p, i) => (
                <li key={p.name} className="person">
                  <Frame className="ph">
                    <Picture name={p.image as ImageName} sizes="(max-width: 860px) 46vw, 20vw" />
                  </Frame>
                  <span className="count">
                    {i + 2}/{leadership.people.length}
                  </span>
                  <h3>{p.name}</h3>
                  <p>{p.role}</p>
                </li>
              ))}
            </Reveal>
            <Pill to={href('/investor-relations/')}>Governance and filings</Pill>
          </div>
        </Wrap>
      </Section>
    </>
  )
}

export function StudioCulture() {
  return (
    <>
      <PageHero index={8} eyebrow="THRIVE culture" lines={['Six letters,', 'one', <It key="i">culture</It>]} body={culture.intro} pill="team" image="colleagues" />
      <Section tone="paper" labelledBy="s2-thrive">
        <Wrap>
          <Display id="s2-thrive" style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)', fontSize: 'clamp(3rem, 8vw, 8rem)' }}>
            Six <It>principles</It>
          </Display>
          <HoverPreview names={['colleagues', 'team', 'precision', 'microscope', 'lobby', 'chemist']} width={300} height={360} radius={22} className="value-list thrive-list">
            {culture.principles.map((p, i) => (
              <li key={p.letter} data-preview={i}>
                <span className="count letter" aria-hidden="true">
                  {p.letter}
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <span className="icon" />
              </li>
            ))}
          </HoverPreview>
        </Wrap>
      </Section>
      <Section tone="accent" labelledBy="s2-voice" className="pad-end">
        <Wrap>
          <div className="trust">
            <Kicker className="k-paper">Voice</Kicker>
            <ScrubWords as="h2" id="s2-voice" className="scrub big" dim={0.3}>
              {culture.title}
            </ScrubWords>
            <Pill to={href('/careers/')} on="ink">
              Explore careers
            </Pill>
          </div>
        </Wrap>
      </Section>
    </>
  )
}

export function StudioOffices() {
  return (
    <>
      <PageHero index={9} eyebrow="Global offices" lines={['Hyderabad', 'is', <It key="i">home</It>]} body={offices.title} pill="lobby" image="port" />
      <Section tone="accent" className="band" label="Countries">
        <Marquee items={countries} duration={24} className="m1" />
      </Section>
      <Section tone="cream" labelledBy="s2-regions">
        <Wrap>
          <div className="reach-grid">
            <div className="copy">
              <Kicker>Regions</Kicker>
              <Display id="s2-regions" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)' }}>
                Six countries, <It>four</It> regions
              </Display>
              <Lead>{offices.lead}</Lead>
            </div>
            <Frame className="map">
              <Parallax amount={8} style={{ position: 'absolute', inset: 0 }}>
                <Picture name="towers" sizes="(max-width: 860px) 92vw, 50vw" />
              </Parallax>
            </Frame>
            <Reveal as="ul" className="cities" y={50}>
              {offices.regions.map((r, i) => (
                <li key={r.title}>
                  <span className="count">
                    {i + 1}/{offices.regions.length}
                  </span>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </Wrap>
      </Section>
      <Section tone="paper" labelledBy="s2-hubs" className="pad-end">
        <Wrap>
          <Display id="s2-hubs" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', marginBottom: '3rem' }}>
            Hub <It>time</It>
          </Display>
          <Reveal as="ul" className="cities hub-cards" y={50}>
            {hubs.map((o, i) => (
              <li key={o.city}>
                <span className="count">
                  {i + 1}/{hubs.length}
                </span>
                <h3>{o.city}</h3>
                <p>{o.role}</p>
                <LocalTime tz={o.tz} className="time" />
              </li>
            ))}
          </Reveal>
          <div className="actions">
            <Pill to={href('/contact-us/')} on="accent">
              Request an introduction
            </Pill>
          </div>
        </Wrap>
      </Section>
    </>
  )
}

export function StudioInvestors() {
  return (
    <>
      <PageHero index={6} eyebrow="Investor relations" lines={['Filings,', 'policies', <It key="i">&amp; governance</It>]} body={investors.lead} pill="lobby" image="towers" />
      <Section tone="cream" labelledBy="s2-docs" className="pad-end">
        <Wrap>
          <Display id="s2-docs" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', marginBottom: '3rem' }}>
            Company <It>records</It>
          </Display>
          <ul className="doc-list">
            {investors.documents.map((d, i) => (
              <li key={d.title}>
                <a href={d.external ? d.href : link(d.href ?? '/')} target={d.href?.endsWith('.pdf') ? '_blank' : undefined} rel="noopener">
                  <span className="count">
                    {i + 1}/{investors.documents.length}
                  </span>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                  <span className="go">
                    <Arrow />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="actions">
            <Pill to={href('/contact-us/')}>Request a document</Pill>
          </div>
        </Wrap>
      </Section>
    </>
  )
}
