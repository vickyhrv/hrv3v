import Link from 'next/link'
import { archivePosts, careersPage, featuredPosts, formatDate, postHref, roles, type Post, type Role } from '@hrv/core/content'
import type { ImageName } from '@hrv/core/images'
import { Reveal, ScrubWords, SplitReveal } from '@hrv/core/motion'
import { ApplicationForm, Picture, RoleBrowser } from '@hrv/core/ui'
import { PageHero } from './PageHero'
import { Arrow, Btn, Display, Eyebrow, Frame, Hi, href, Lead, pad, Panel, Section, Wrap } from './ui'

const art: Record<string, ImageName> = {
  'the-boos-the-fire-and-the-voice-that-kept-count': 'sealing',
  'licensed-in-germany-ready-for-europe': 'port',
  'keeping-clinical-trials-on-schedule': 'microscope',
}

export function AlphaCareers() {
  return (
    <>
      <PageHero
        crumb="Careers"
        eyebrow="Careers"
        lines={['Work behind', <em key="e">a medicine.</em>]}
        body={careersPage.title}
        image="labCorridor"
        caption="LOT 01 · Hyderabad"
        specs={[
          { k: 'Open roles', v: pad(roles.length) },
          { k: 'Culture', v: 'THRIVE' },
        ]}
      >
        <Btn to="#roles">
          View {roles.length} openings <Arrow />
        </Btn>
      </PageHero>
      <Section tone="graphite" labelledBy="a3-why">
        <Wrap>
          <Eyebrow>Why HRV</Eyebrow>
          <h2 id="a3-why" className="sr-only">
            Why HRV
          </h2>
          <ScrubWords className="big-scrub" dim={0.15}>
            {careersPage.story}
          </ScrubWords>
        </Wrap>
      </Section>
      <Section id="roles" labelledBy="a3-roles" className="roles-sec">
        <Wrap>
          <Eyebrow>Openings</Eyebrow>
          <Display id="a3-roles" style={{ margin: '1.25rem 0 clamp(2rem, 4vw, 3.5rem)' }}>
            Open <Hi>positions.</Hi>
          </Display>
          <Panel className="role-browser">
            <RoleBrowser roles={roles} base="/v3" />
          </Panel>
        </Wrap>
      </Section>
      <Section tone="graphite" labelledBy="a3-life">
        <Wrap>
          <div className="mission">
            <Eyebrow>THRIVE</Eyebrow>
            <h2 id="a3-life" className="title">
              {careersPage.life}
            </h2>
            <div className="actions">
              <Btn to={href('/people-and-culture/')} line>
                Read about THRIVE <Arrow />
              </Btn>
            </div>
            <div className="flag" aria-hidden="true" />
          </div>
        </Wrap>
      </Section>
    </>
  )
}

export function AlphaRole({ role }: { role: Role }) {
  return (
    <article className="post">
      <Wrap className="narrow">
        <Link href={href('/careers/#roles')} className="back">
          <span aria-hidden="true">←</span> All openings
        </Link>
        <Eyebrow>{role.department}</Eyebrow>
        <SplitReveal as="h1" className="ptitle" onScroll={false} by="lines">
          {role.title}
        </SplitReveal>
        <dl className="specs">
          {[
            { k: 'Location', v: role.location },
            { k: 'Type', v: role.type },
          ]
            .filter((s) => s.v)
            .map((s) => (
              <div key={s.k}>
                <dt>{s.k}</dt>
                <dd>{s.v}</dd>
              </div>
            ))}
        </dl>
        <Lead>{role.summary}</Lead>
        <Btn to={href(`/careers/roles/${role.slug}/apply/`)}>
          Apply for this role <Arrow />
        </Btn>
        <div className="prose" dangerouslySetInnerHTML={{ __html: role.body }} />
        <Btn to={href(`/careers/roles/${role.slug}/apply/`)} line>
          Apply now <Arrow />
        </Btn>
      </Wrap>
    </article>
  )
}

export function AlphaApply({ role }: { role: Role }) {
  return (
    <section className="post">
      <Wrap>
        <Link href={href(`/careers/roles/${role.slug}/`)} className="back">
          <span aria-hidden="true">←</span> Role description
        </Link>
        <div className="contact-layout apply">
          <Panel className="form-box">
            <div className="fbar" aria-hidden="true">
              <span>Application</span>
              <span>REF / {role.slug.slice(0, 18).toUpperCase()}</span>
            </div>
            <div className="inner">
              <Eyebrow>{role.department}</Eyebrow>
              <h1>
                Apply for <Hi>{role.title}</Hi>
              </h1>
              <p className="sub">Have your résumé ready as a PDF up to 3 MB. Include your current location, qualifications and experience.</p>
              <ApplicationForm role={role.slug} className="form" />
            </div>
          </Panel>
          <div className="side">
            <Panel className="pic">
              <Picture name="colleagues" sizes="(max-width: 900px) 92vw, 40vw" />
            </Panel>
            <div className="direct">
              <Eyebrow>The role</Eyebrow>
              <p>{role.summary}</p>
              <p className="mono">
                {role.location} · {role.type}
              </p>
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  )
}

export function AlphaNewsroom() {
  return (
    <>
      <PageHero crumb="Newsroom" eyebrow="Newsroom" lines={['Field', <em key="e">notes.</em>]} body="Stories from the people who keep medicines moving, group news and the HRV Pharma archive." />
      <Section tone="graphite" label="Articles">
        <Wrap>
          <Reveal as="ul" className="post-grid" y={50}>
            {featuredPosts.map((p, i) => (
              <li key={p.slug}>
                <Link href={href(postHref(p))}>
                  <Frame className="ph">
                    <Picture name={art[p.slug] ?? 'tablets'} sizes="(max-width: 900px) 92vw, 33vw" priority={i === 0} />
                  </Frame>
                  <div className="meta">
                    <span>No. {pad(i + 1)}</span>
                    <span>{p.category}</span>
                  </div>
                  <h2>{p.title}</h2>
                  <p>{p.summary}</p>
                  <span className="read">
                    Read <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </Reveal>
        </Wrap>
      </Section>
      <Section id="archive" labelledBy="a3-archive">
        <Wrap>
          <Eyebrow>Archive</Eyebrow>
          <Display id="a3-archive" style={{ margin: '1.25rem 0 clamp(2rem, 4vw, 3.5rem)' }}>
            News <Hi>archive.</Hi>
          </Display>
          <ul className="archive">
            {archivePosts.map((p, i) => (
              <li key={p.slug}>
                <Link href={href(postHref(p))}>
                  <span className="n">{pad(i + 1)}</span>
                  <time dateTime={p.date ?? undefined}>{formatDate(p.date)}</time>
                  <span className="t">{p.title}</span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </Wrap>
      </Section>
    </>
  )
}

export function AlphaArticle({ post }: { post: Post }) {
  const image = art[post.slug]
  const next = post.kind === 'article' ? featuredPosts[(featuredPosts.findIndex((p) => p.slug === post.slug) + 1) % featuredPosts.length] : null
  return (
    <article className="post">
      <Wrap className="narrow">
        <Link href={href(post.kind === 'article' ? '/newsroom/' : '/newsroom/#archive')} className="back">
          <span aria-hidden="true">←</span> {post.kind === 'article' ? 'All stories' : 'News archive'}
        </Link>
        <Eyebrow>{post.category}</Eyebrow>
        <SplitReveal as="h1" className="ptitle" onScroll={false} by="lines">
          {post.title}
        </SplitReveal>
        {post.date ? (
          <p className="meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </p>
        ) : null}
        {post.kind === 'article' && post.summary ? <Lead>{post.summary}</Lead> : null}
      </Wrap>
      {image ? (
        <Wrap>
          <Panel className="cover">
            <Frame className="ph">
              <Picture name={image} sizes="96vw" priority />
            </Frame>
          </Panel>
        </Wrap>
      ) : null}
      <Wrap className="narrow">
        <div className="prose" dangerouslySetInnerHTML={{ __html: post.body }} />
        {next ? (
          <Link href={href(postHref(next))} className="next">
            <span>Up next</span>
            <strong>{next.title}</strong>
          </Link>
        ) : null}
      </Wrap>
    </article>
  )
}
