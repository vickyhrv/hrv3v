import Link from 'next/link'
import { home, countries, featuredPosts, postHref } from '@hrv/core/content'
import { images, type ImageName } from '@hrv/core/images'
import { SplitReveal, ScrubText, Parallax, CountUp, Stagger } from '@hrv/core/motion'
import { Picture, Magnetic, Marquee } from '@hrv/core/ui'
import { TwinSites } from '@/components/home/TwinSites'
import { HeroCinema } from '@/components/home/HeroCinema'
import { ModelStory } from '@/components/home/ModelStory'
import { Cards, CtaEnd } from '@/components/blocks'

const newsImage: Record<string, ImageName> = {
  'the-boos-the-fire-and-the-voice-that-kept-count': 'sealing',
  'licensed-in-germany-ready-for-europe': 'port',
  'keeping-clinical-trials-on-schedule': 'microscope',
}

export default function Home() {
  return (
    <>
      <HeroCinema />

      <section className="section-tight" aria-label="Where HRV is present">
        <Marquee items={countries} />
      </section>

      <section className="wrap twin" aria-labelledby="twin-title">
        <div className="stack" style={{ ['--gap' as string]: '28px' }}>
          <SplitReveal as="h2" id="twin-title" className="h1" by="lines">
            One molecule. Two qualified sites.
          </SplitReveal>
          <p className="lead">The filing stays in HRV’s name. If one plant stops, the second site keeps supply moving under the same dossier and the same team.</p>
          <p className="hero-meta">
            <span>
              <strong>6</strong> countries
            </span>
            <span>
              <strong>25</strong> products
            </span>
            <span>
              <strong>EcoVadis</strong> Bronze
            </span>
          </p>
        </div>
        <TwinSites />
      </section>

      <section className="section wrap chapter-fire" aria-labelledby="fire-title">
        <div>
          <p className="fire-year num" aria-hidden="true">
            {home.fire.year}
          </p>
          <h2 id="fire-title" className="sr-only">
            Why HRV files at two sites
          </h2>
          <ScrubText className="fire-text" text={home.fire.lines.join(' ')} />
          <p className="body" style={{ marginTop: 32 }}>
            <Link className="link" href="/newsroom/articles/the-boos-the-fire-and-the-voice-that-kept-count/">
              Read the founder’s story
            </Link>
          </p>
        </div>
        <Parallax className="fire-media" amount={16} style={{ borderRadius: 'var(--r-lg)' }}>
          <Picture name="labCorridor" sizes="(min-width: 900px) 55vw, 100vw" />
        </Parallax>
      </section>

      <ModelStory />

      <section className="section wrap" aria-labelledby="facts-title">
        <h2 id="facts-title" className="h2" style={{ maxWidth: '18ch', marginBottom: 64 }}>
          A group built so supply never rests on one building.
        </h2>
        <div className="facts">
          {home.facts.map((f) => (
            <div key={f.label} className="fact">
              <p className="fact-value num">
                {f.prefix ? <span style={{ fontSize: '0.4em', letterSpacing: '-0.02em', marginRight: 8 }}>{f.prefix}</span> : null}
                <CountUp value={f.value} />
                {f.suffix ? <em>{f.suffix}</em> : null}
              </p>
              <p>{f.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="band" aria-labelledby="partner-title">
        <Parallax className="band-media" amount={12}>
          <Picture name="port" sizes="100vw" />
        </Parallax>
        <div className="band-card">
          <SplitReveal as="h2" id="partner-title" className="h2" by="lines">
            {home.partner.title}
          </SplitReveal>
          <div className="stack">
            <p className="body">{home.partner.text}</p>
            <Magnetic href="/partnerships/" className="btn btn-orange">
              Become a partner
            </Magnetic>
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="group-title">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 32, flexWrap: 'wrap', marginBottom: 48 }}>
          <h2 id="group-title" className="h2">
            {home.group.title}
          </h2>
          <p className="lead">{home.group.text}</p>
        </div>
        <Cards items={home.group.companies} />
      </section>

      <section className="section-tight wrap" aria-labelledby="news-title">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 24, marginBottom: 40 }}>
          <h2 id="news-title" className="h2">
            From the newsroom
          </h2>
          <Link className="link" href="/newsroom/">
            All stories
          </Link>
        </div>
        <Stagger className="news-grid">
          {featuredPosts.map((p) => {
            const img = newsImage[p.slug] ?? 'tablets'
            return (
              <Link key={p.slug} href={postHref(p)} className="news-card">
                <div className="thumb">
                  <Picture name={img} sizes="(min-width: 900px) 33vw, 100vw" alt={images[img].alt} />
                </div>
                <span className="kicker">{p.category}</span>
                <h3 className="h3">{p.title}</h3>
              </Link>
            )
          })}
        </Stagger>
      </section>

      <CtaEnd title="Which molecule are you planning for?" href="/contact-us/" label="Start a conversation" note="Include the product and destination market so we can bring in the right team." />
    </>
  )
}
