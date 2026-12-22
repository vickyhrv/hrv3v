import Link from 'next/link'
import { about, countries, culture, home, investors, leadership, offices } from '@hrv/core/content'
import type { ImageName } from '@hrv/core/images'
import { Lottie, Parallax, Reveal, ScrubWords } from '@hrv/core/motion'
import { Marquee, Picture } from '@hrv/core/ui'
import { hubs, inKit, model } from '../content'
import { HubTable } from './HubTable'
import { Milestones } from './interactive'
import { PageHero } from './PageHero'
import { Arrow, Btn, Display, Eyebrow, Fig, Frame, Hi, href, Lead, ORANGE, pad, Panel, Section, TITANIUM, Wrap } from './ui'

const link = (path: string) => (inKit(path) ? href(path) : path)

export function AlphaAbout() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="About HRV Pharma"
        lines={['Connecting makers', <em key="e">with markets.</em>]}
        body={about.title}
        image="labCorridor"
        caption="LOT 01 · Where every filing begins"
        specs={[
          { k: 'Headquarters', v: 'Hyderabad' },
          { k: 'Group', v: 'NHG · Phatebo' },
          { k: 'Countries', v: pad(countries.length) },
          { k: 'Sites per molecule', v: '02' },
        ]}
      />

      <Section tone="graphite" labelledBy="a3-story">
        <Wrap>
          <div className="split">
            <Panel className="pic">
              <Parallax amount={6} style={{ position: 'absolute', inset: 0 }}>
                <Picture name="team" sizes="(max-width: 900px) 92vw, 45vw" />
              </Parallax>
              <Fig>LOT 02</Fig>
            </Panel>
            <div className="copy">
              <Eyebrow>{about.question}</Eyebrow>
              <Display id="a3-story" style={{ fontSize: 'clamp(2.6rem, 5vw, 5rem)' }}>
                One team, <Hi>one answer.</Hi>
              </Display>
              <Lead>{about.answer}</Lead>
              <Lead>
                {home.model.title} {home.model.lead}
              </Lead>
              <ul className="chips">
                {countries.map((c, i) => (
                  <li key={c}>
                    <span>{pad(i + 1)}</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Wrap>
      </Section>

      <Milestones />

      <Section labelledBy="a3-pillars">
        <Wrap>
          <Eyebrow>Pillars</Eyebrow>
          <Display id="a3-pillars" style={{ margin: '1.25rem 0 clamp(2.5rem, 5vw, 4rem)' }}>
            What we <Hi>stand on.</Hi>
          </Display>
          <Reveal as="ul" className="cells four" y={40}>
            {about.pillars.map((p, i) => (
              <Panel as="li" key={p.title} data-lottie-hover="">
                <span className="i">{pad(i + 1)}</span>
                <Lottie name={model[i % model.length].icon} accent={ORANGE} ink={TITANIUM} once size={64} />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                {p.href ? (
                  <Link href={link(p.href)} className="more">
                    Read more <Arrow />
                  </Link>
                ) : null}
              </Panel>
            ))}
          </Reveal>
        </Wrap>
      </Section>

      <Section tone="graphite" labelledBy="a3-identity">
        <Wrap>
          <div className="split">
            <div className="copy">
              <Eyebrow>Our identity</Eyebrow>
              <Display id="a3-identity" style={{ fontSize: 'clamp(2.6rem, 5vw, 5rem)' }}>
                {about.macaws.title}
              </Display>
              <Lead>{about.macaws.text}</Lead>
            </div>
            <Panel className="pic white">
              <Picture name="macaws" sizes="(max-width: 900px) 92vw, 45vw" style={{ background: '#fff' }} />
              <Fig>LOT 03</Fig>
            </Panel>
          </div>
        </Wrap>
      </Section>

      <Section labelledBy="a3-group">
        <Wrap>
          <div className="mission">
            <Eyebrow>The HRV Group</Eyebrow>
            <ScrubWords as="h2" id="a3-group" className="title" dim={0.15}>
              {home.model.title}
            </ScrubWords>
            <ul className="group-list">
              {about.subsidiaries.map((s, i) => (
                <li key={s.title}>
                  <a href={s.href}>
                    <span className="n">{pad(i + 1)}</span>
                    <strong>{s.title}</strong>
                    <span className="t">{s.text}</span>
                    <Arrow />
                  </a>
                </li>
              ))}
            </ul>
            <div className="flag" aria-hidden="true" />
          </div>
        </Wrap>
      </Section>
    </>
  )
}

export function AlphaLeadership() {
  const [lead, ...board] = leadership.people
  return (
    <>
      <PageHero
        crumb="Leadership"
        eyebrow="Management team"
        lines={['The people', <em key="e">behind HRV.</em>]}
        body={leadership.intro}
        specs={[
          { k: 'Board', v: pad(leadership.people.length) },
          { k: 'Headquarters', v: 'Hyderabad' },
        ]}
      />
      <Section tone="graphite" label="Board of directors">
        <Wrap>
          <Panel as="article" className="lead-person">
            <Frame className="ph">
              <Picture name={lead.image as ImageName} sizes="(max-width: 900px) 92vw, 40vw" priority />
            </Frame>
            <div className="copy">
              <Eyebrow>Founder</Eyebrow>
              <h2>{lead.name}</h2>
              <p className="role">Founder and {lead.role}</p>
              <Lead>{leadership.title}</Lead>
            </div>
          </Panel>
          <Reveal as="ul" className="board" y={40}>
            {board.map((p, i) => (
              <Panel as="li" key={p.name}>
                <Frame className="ph">
                  <Picture name={p.image as ImageName} sizes="(max-width: 900px) 46vw, 20vw" />
                </Frame>
                <span className="i">
                  {pad(i + 2)} / {pad(leadership.people.length)}
                </span>
                <h3>{p.name}</h3>
                <p>{p.role}</p>
              </Panel>
            ))}
          </Reveal>
          <div className="actions">
            <Btn to={href('/investor-relations/')} line>
              Governance and filings <Arrow />
            </Btn>
          </div>
        </Wrap>
      </Section>
    </>
  )
}

export function AlphaCulture() {
  return (
    <>
      <PageHero crumb="People and culture" eyebrow="THRIVE culture" lines={['Six letters,', <em key="e">one culture.</em>]} body={culture.intro} image="colleagues" caption="LOT 01 · The HRV team" />
      <Section tone="graphite" labelledBy="a3-thrive">
        <Wrap>
          <Eyebrow>THRIVE</Eyebrow>
          <Display id="a3-thrive" style={{ margin: '1.25rem 0 clamp(2.5rem, 5vw, 4rem)' }}>
            Six <Hi>principles.</Hi>
          </Display>
          <Reveal as="ul" className="cells three" y={40}>
            {culture.principles.map((p) => (
              <Panel as="li" key={p.letter}>
                <span className="letter" aria-hidden="true">
                  {p.letter}
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Panel>
            ))}
          </Reveal>
        </Wrap>
      </Section>
      <Section labelledBy="a3-voice">
        <Wrap>
          <div className="mission">
            <Eyebrow>Voice</Eyebrow>
            <ScrubWords as="h2" id="a3-voice" className="title" dim={0.15}>
              {culture.title}
            </ScrubWords>
            <div className="actions">
              <Btn to={href('/careers/')}>
                Explore careers <Arrow />
              </Btn>
            </div>
            <div className="flag" aria-hidden="true" />
          </div>
        </Wrap>
      </Section>
    </>
  )
}

export function AlphaOffices() {
  return (
    <>
      <PageHero
        crumb="Global offices"
        eyebrow="Global offices"
        lines={['Hyderabad', <em key="e">is home.</em>]}
        body={offices.title}
        image="towers"
        caption="LOT 01 · Four hubs, six countries"
        specs={[
          { k: 'Hubs', v: pad(hubs.length) },
          { k: 'Countries', v: pad(countries.length) },
          { k: 'Regions', v: pad(offices.regions.length) },
          { k: 'Headquarters', v: 'Hyderabad' },
        ]}
      />
      <div className="band" aria-hidden="true">
        <Marquee items={countries} duration={30} className="m" />
      </div>
      <Section tone="graphite" labelledBy="a3-regions">
        <Wrap>
          <Eyebrow>Regions</Eyebrow>
          <Display id="a3-regions" style={{ margin: '1.25rem 0 1.5rem' }}>
            Six countries. <Hi>Four regions.</Hi>
          </Display>
          <Lead className="gap-b">{offices.lead}</Lead>
          <Reveal as="ul" className="cells four" y={40}>
            {offices.regions.map((r, i) => (
              <Panel as="li" key={r.title}>
                <span className="i">{pad(i + 1)}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </Panel>
            ))}
          </Reveal>
        </Wrap>
      </Section>
      <Section labelledBy="a3-hubs">
        <Wrap>
          <div className="net-grid">
            <div className="copy">
              <Eyebrow>Hub time</Eyebrow>
              <Display id="a3-hubs" style={{ fontSize: 'clamp(2.6rem, 6vw, 6rem)' }}>
                Four hubs. <Hi>Always on.</Hi>
              </Display>
              <Btn to={href('/contact-us/')}>
                Request an introduction <Arrow />
              </Btn>
            </div>
            <Panel className="globe">
              <Parallax amount={6} style={{ position: 'absolute', inset: 0 }}>
                <Picture name="lobby" sizes="(max-width: 900px) 92vw, 50vw" />
              </Parallax>
            </Panel>
            <HubTable />
          </div>
        </Wrap>
      </Section>
    </>
  )
}

export function AlphaInvestors() {
  return (
    <>
      <PageHero
        crumb="Investor relations"
        eyebrow="Investor relations"
        lines={['Filings &', <em key="e">governance.</em>]}
        body={investors.lead}
        image="lobby"
        caption="LOT 01 · HRV Global LifeSciences, Hyderabad"
        specs={[{ k: 'Records', v: pad(investors.documents.length) }]}
      />
      <Section tone="graphite" labelledBy="a3-docs">
        <Wrap>
          <Eyebrow>Company records</Eyebrow>
          <Display id="a3-docs" style={{ margin: '1.25rem 0 clamp(2.5rem, 5vw, 4rem)' }}>
            On <Hi>record.</Hi>
          </Display>
          <ul className="doc-list">
            {investors.documents.map((d, i) => (
              <li key={d.title}>
                <a href={d.external ? d.href : link(d.href ?? '/')} target={d.href?.endsWith('.pdf') ? '_blank' : undefined} rel="noopener">
                  <span className="n">{pad(i + 1)}</span>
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
            <Btn to={href('/contact-us/')} line>
              Request a document <Arrow />
            </Btn>
          </div>
        </Wrap>
      </Section>
    </>
  )
}
