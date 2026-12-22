import Link from 'next/link'
import { archivePosts, careersPage, featuredPosts, formatDate, postHref, roles, type Post, type Role } from '@hrv/core/content'
import type { ImageName } from '@hrv/core/images'
import { Reveal, ScrubWords, SplitReveal } from '@hrv/core/motion'
import { ApplicationForm, Picture, RoleBrowser } from '@hrv/core/ui'
import { PageHero } from './PageHero'
import { Display, Frame, href, It, Kicker, Lead, Pill, Section, Tag, Wrap } from './ui'

const art: Record<string, ImageName> = {
  'the-boos-the-fire-and-the-voice-that-kept-count': 'sealing',
  'licensed-in-germany-ready-for-europe': 'port',
  'keeping-clinical-trials-on-schedule': 'microscope',
}

export function StudioCareers() {
  return (
    <>
      <PageHero index={4} eyebrow="Careers" lines={['Work on', 'decisions', <It key="i">behind a medicine</It>]} body={careersPage.title} pill="colleagues" image="labCorridor">
        <Pill to="#roles" on="accent">
          View {roles.length} openings
        </Pill>
      </PageHero>
      <Section tone="cream" labelledBy="s2-why">
        <Wrap>
          <div className="about-grid">
            <Kicker id="s2-why">A single product brings different disciplines together</Kicker>
            <ScrubWords as="p" className="statement" dim={0.25}>
              {careersPage.story}
            </ScrubWords>
          </div>
        </Wrap>
      </Section>
      <Section tone="paper" id="roles" labelledBy="s2-roles" className="roles-sec">
        <Wrap>
          <Display id="s2-roles" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', marginBottom: '2.5rem' }}>
            Open <It>positions</It>
          </Display>
          <div className="role-browser">
            <RoleBrowser roles={roles} base="/v2" />
          </div>
        </Wrap>
      </Section>
      <Section tone="accent" labelledBy="s2-life" className="pad-end">
        <Wrap>
          <div className="trust">
            <Kicker className="k-paper">THRIVE</Kicker>
            <h2 id="s2-life">{careersPage.life}</h2>
            <Pill to={href('/people-and-culture/')} on="ink">
              Read about THRIVE
            </Pill>
          </div>
        </Wrap>
      </Section>
    </>
  )
}

export function StudioRole({ role }: { role: Role }) {
  return (
    <article className="post">
      <Wrap className="narrow">
        <Link href={href('/careers/#roles')} className="back">
          <span aria-hidden="true">←</span> All openings
        </Link>
        <Kicker>{role.department}</Kicker>
        <SplitReveal as="h1" className="ptitle" onScroll={false} by="lines">
          {role.title}
        </SplitReveal>
        <ul className="tags">
          {[role.location, role.type].filter(Boolean).map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>
        <Lead>{role.summary}</Lead>
        <Pill to={href(`/careers/roles/${role.slug}/apply/`)} on="accent">
          Apply for this role
        </Pill>
        <div className="prose" dangerouslySetInnerHTML={{ __html: role.body }} />
        <Pill to={href(`/careers/roles/${role.slug}/apply/`)}>Apply now</Pill>
      </Wrap>
    </article>
  )
}

export function StudioApply({ role }: { role: Role }) {
  return (
    <section className="post">
      <Wrap>
        <Link href={href(`/careers/roles/${role.slug}/`)} className="back">
          <span aria-hidden="true">←</span> Role description
        </Link>
        <div className="contact-layout apply">
          <div className="card">
            <Kicker>{role.department}</Kicker>
            <h1>
              Apply for <It>{role.title}</It>
            </h1>
            <p className="sub">Have your résumé ready as a PDF up to 3 MB. Include your current location, qualifications and experience.</p>
            <ApplicationForm role={role.slug} className="form" />
          </div>
          <div className="side">
            <Frame className="pic">
              <Picture name="colleagues" sizes="(max-width: 900px) 92vw, 40vw" />
            </Frame>
            <div className="direct">
              <Kicker className="k-paper">The role</Kicker>
              <p>{role.summary}</p>
              <p>
                {role.location} · {role.type}
              </p>
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  )
}

export function StudioNewsroom() {
  return (
    <>
      <PageHero index={5} eyebrow="Newsroom" lines={['Stories', 'that keep', <It key="i">medicines moving</It>]} body="Stories from the people who keep medicines moving, group news and the HRV Pharma archive." />
      <Section tone="cream" label="Articles">
        <Wrap>
          <Reveal as="ul" className="post-grid" y={60}>
            {featuredPosts.map((p, i) => (
              <li key={p.slug}>
                <Link href={href(postHref(p))}>
                  <Frame className="ph">
                    <Picture name={art[p.slug] ?? 'tablets'} sizes="(max-width: 900px) 92vw, 33vw" priority={i === 0} />
                  </Frame>
                  <div className="meta">
                    <span>
                      {i + 1}/{featuredPosts.length}
                    </span>
                    <span>{p.category}</span>
                  </div>
                  <h2>{p.title}</h2>
                  <p>{p.summary}</p>
                  <Tag className="read">Read article</Tag>
                </Link>
              </li>
            ))}
          </Reveal>
        </Wrap>
      </Section>
      <Section tone="paper" id="archive" labelledBy="s2-archive" className="pad-end">
        <Wrap>
          <Display id="s2-archive" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', marginBottom: '2.5rem' }}>
            News <It>archive</It>
          </Display>
          <ul className="archive">
            {archivePosts.map((p) => (
              <li key={p.slug}>
                <Link href={href(postHref(p))}>
                  <time dateTime={p.date ?? undefined}>{formatDate(p.date)}</time>
                  <span>{p.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Wrap>
      </Section>
    </>
  )
}

export function StudioArticle({ post }: { post: Post }) {
  const image = art[post.slug]
  const next = post.kind === 'article' ? featuredPosts[(featuredPosts.findIndex((p) => p.slug === post.slug) + 1) % featuredPosts.length] : null
  return (
    <article className="post">
      <Wrap className="narrow">
        <Link href={href(post.kind === 'article' ? '/newsroom/' : '/newsroom/#archive')} className="back">
          <span aria-hidden="true">←</span> {post.kind === 'article' ? 'All stories' : 'News archive'}
        </Link>
        <Kicker>{post.date ? <time dateTime={post.date}>{formatDate(post.date)}</time> : post.category}</Kicker>
        <SplitReveal as="h1" className="ptitle" onScroll={false} by="lines">
          {post.title}
        </SplitReveal>
        {post.kind === 'article' && post.summary ? <Lead>{post.summary}</Lead> : null}
      </Wrap>
      {image ? (
        <Wrap>
          <Frame className="cover">
            <Picture name={image} sizes="96vw" priority />
          </Frame>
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
