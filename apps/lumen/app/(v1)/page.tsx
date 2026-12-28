import Link from 'next/link'
import { home, countries, featuredPosts, postHref, services } from '@hrv/core/content'
import { images } from '@hrv/core/images'
import { postImage } from '@/lib/post-art'
import { v1 } from '@/lib/v1-photos'
import { SplitReveal, ScrubText, Parallax, CountUp, Stagger } from '@hrv/core/motion'
import { Accordion, Picture, Magnetic, Marquee } from '@hrv/core/ui'
import { faq, portfolio } from '@/versions/content'
import { CapsulePath, ExpandPanels } from '@/components/interactive'
import { TwinSites } from '@/components/home/TwinSites'
import { HeroCinema } from '@/components/home/HeroCinema'
import { ModelStory } from '@/components/home/ModelStory'
import { Cards, CtaEnd, Head } from '@/components/blocks'

export default function Home() {
  return (
    <>
      <HeroCinema />

      <section className="section-tight" aria-label="Where HRV is present">
        <Marquee items={countries} skew />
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
          <Picture name={v1.home.fire} sizes="(min-width: 900px) 55vw, 100vw" />
        </Parallax>
      </section>

      <ModelStory />

      <section className="section wrap" aria-labelledby="portfolio-title">
        <Head kicker="Portfolio" id="portfolio-title" title="Four lines, one dossier." lead="From the first filing to the finished product, with one team answering for both." />
        <ExpandPanels
          items={portfolio.map((p) => ({
            id: p.id,
            tag: p.tag,
            title: p.title,
            text: p.body,
            image: p.image,
            meta: p.id === 'filing' ? 'Services' : `${p.items.length} listed`,
            href: p.id === 'filing' ? '/services/' : `/products/#${encodeURIComponent(p.id === 'iv' ? 'IV therapy' : p.tag)}`,
          }))}
        />
      </section>

      <CapsulePath
        id="path-title"
        kicker="Process"
        title="Filing to supply."
        lead="Five checkpoints, with one team answering for every one."
        steps={services.steps}
        images={[...v1.home.process]}
        cta={{ href: '/services/', label: 'See how we work' }}
      />
      <section className="section wrap" aria-labelledby="facts-title">
        <div className="sec-head">
          <SplitReveal as="h2" id="facts-title" className="h2" by="lines">
            A group built so supply never rests on one building.
          </SplitReveal>
        </div>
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
          <Picture name={v1.home.partnerBand} sizes="100vw" />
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
        <Head id="group-title" title={home.group.title} lead={home.group.text} />
        <Cards items={home.group.companies} />
      </section>

      <section className="section-tight wrap" aria-labelledby="news-title">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 24, marginBottom: 40 }}>
          <SplitReveal as="h2" id="news-title" className="h2" by="lines">
            From the newsroom
          </SplitReveal>
          <Link className="link" href="/newsroom/">
            All stories
          </Link>
        </div>
        <Stagger className="news-grid">
          {featuredPosts.map((p) => {
            const img = postImage(p.slug)
            return (
              <Link key={p.slug} href={postHref(p)} className="news-card" data-cursor="Read">
                <div className="thumb" data-tilt="6">
                  <Picture name={img} sizes="(min-width: 900px) 33vw, 100vw" alt={images[img].alt} />
                </div>
                <span className="kicker">{p.category}</span>
                <h3 className="h3">{p.title}</h3>
              </Link>
            )
          })}
        </Stagger>
      </section>

      <section className="section wrap split faq-sec" aria-labelledby="faq-title">
        <div className="stack">
          <span className="kicker">FAQ</span>
          <SplitReveal as="h2" id="faq-title" className="h2" by="lines">
            Questions, answered.
          </SplitReveal>
          <p className="lead">Our team answers every enquiry directly.</p>
        </div>
        <Accordion className="faq" items={faq} />
      </section>
      <CtaEnd title="Which molecule are you planning for?" href="/contact-us/" label="Start a conversation" note="Include the product and destination market so we can bring in the right team." />
    </>
  )
}
