'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { about, home } from '@hrv/core/content'
import { CountUp, DosageTimeline, gsap, Lottie, Parallax, prefersReducedMotion, Reveal, ScrubWords, useGSAP } from '@hrv/core/motion'
import { Accordion, Picture } from '@hrv/core/ui'
import { faq, model, partner, portfolio, process, quality, reach, stats } from '../content'
import { HubTable } from './HubTable'
import { Arrow, Btn, Display, Eyebrow, Hi, href, Lead, ORANGE, pad, Panel, Section, TITANIUM, Wrap } from './ui'

/** Feeds pointer position (and a tilt) to any [data-spot] tile inside the returned ref as CSS variables. */
function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia('(hover: hover)').matches) return
    const move = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-spot]')
      if (!t) return
      const r = t.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      t.style.setProperty('--mx', `${x}px`)
      t.style.setProperty('--my', `${y}px`)
      t.style.setProperty('--rx', `${((y / r.height - 0.5) * -6).toFixed(2)}deg`)
      t.style.setProperty('--ry', `${((x / r.width - 0.5) * 6).toFixed(2)}deg`)
    }
    el.addEventListener('pointermove', move, { passive: true })
    return () => el.removeEventListener('pointermove', move)
  }, [])
  return ref
}

export function AlphaHome() {
  return (
    <>
      <Hero />
      <Overview />
      <Portfolio />
      <Quality />
      <Model />
      <Network />
      <Process />
      <Partner />
      <Faq />
    </>
  )
}

function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el || prefersReducedMotion()) return
      const media = el.querySelector('[data-media]')
      gsap
        .timeline({ delay: 0.15 })
        .from(el.querySelectorAll('[data-line] > span'), { yPercent: 105, stagger: 0.1, duration: 1.2, ease: 'expo.out' })
        .from(el.querySelectorAll('[data-in]'), { opacity: 0, y: 16, stagger: 0.08, duration: 1 }, 0.5)
        .from(media, { opacity: 0, y: 80, duration: 1.4, ease: 'expo.out' }, 0.3)
      gsap.fromTo(media, { clipPath: 'inset(0px 12px 0px 12px round 18px)' }, { clipPath: 'inset(0px 0px 0px 0px round 0px)', ease: 'none', scrollTrigger: { trigger: media, start: 'top 80%', end: 'top 10%', scrub: true } })
      gsap.fromTo(el.querySelector('[data-media] picture'), { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: media, start: 'top bottom', end: 'bottom top', scrub: true } })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="uhero" aria-labelledby="a3-hero">
      <Wrap className="uh-copy">
        <h1 id="a3-hero" className="uh-title">
          <span className="line" data-line>
            <span>When a plant stops,</span>
          </span>
          <span className="line" data-line>
            <span>
              supply <Hi>shouldn’t</Hi>
            </span>
          </span>
        </h1>
        <div className="uh-row">
          <p data-in>{home.hero.lead}</p>
          <div className="uh-cta" data-in>
            <Btn to={href('/products/')}>
              Explore products <Arrow />
            </Btn>
            <Btn to={href('/contact-us/')} line>
              Talk to our team
            </Btn>
          </div>
        </div>
      </Wrap>
      <div className="uh-media" data-media>
        <Picture name="cleanroom" sizes="100vw" priority />
        <span className="uh-cap">Sterile filling · qualified partner site</span>
      </div>
    </section>
  )
}

function Overview() {
  return (
    <Section labelledBy="a3-overview" className="ov">
      <Wrap>
        <Eyebrow>Overview</Eyebrow>
        <h2 id="a3-overview" className="sr-only">
          Overview
        </h2>
        <ScrubWords className="ov-scrub" dim={0.15}>
          {`${about.title} ${home.model.lead}`}
        </ScrubWords>
        <ul className="ov-strip">
          {stats.map((s) => (
            <li key={s.label}>
              <CountUp value={s.value} suffix={s.suffix} className="n" />
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </Wrap>
    </Section>
  )
}

function Portfolio() {
  const root = useRef<HTMLElement>(null)
  const track = useSpotlight<HTMLUListElement>()

  useGSAP(
    () => {
      const el = root.current
      const row = track.current
      if (!el || !row) return
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const dist = () => Math.max(0, row.scrollWidth - el.clientWidth)
        gsap.to(row, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: el, start: () => (el.offsetHeight > window.innerHeight ? 'bottom bottom' : 'top top'), end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section ref={root} className="pf sec t-graphite" aria-labelledby="a3-portfolio">
      <Wrap className="pf-head">
        <div>
          <Eyebrow>Portfolio</Eyebrow>
          <Display id="a3-portfolio">
            Four lines. <Hi>One dossier.</Hi>
          </Display>
        </div>
        <Lead>Scroll through the portfolio: active ingredients, pellets, IV therapy and the filings behind them.</Lead>
      </Wrap>
      <ul ref={track} className="pf-track">
        {portfolio.map((p, i) => (
          <li key={p.id} className="pf-card" data-spot data-lottie-hover>
            <Link href={href(p.id === 'filing' ? '/services/' : `/products/#${p.id}`)}>
              <div className="pf-pic">
                <Picture name={p.image} sizes="(max-width: 900px) 80vw, 32rem" />
                <span className="pf-lot">LOT {pad(i + 1)}</span>
              </div>
              <div className="pf-body">
                <Lottie name={p.icon} accent={ORANGE} ink={TITANIUM} once size={44} />
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <ul className="pf-items">
                  {p.items.slice(0, 4).map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                <span className="pf-go">
                  {p.id === 'filing' ? 'How we file' : `All ${p.tag === 'IV' ? 'IV therapy' : p.tag}`} <Arrow />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Quality() {
  return (
    <Section labelledBy="a3-quality">
      <Wrap>
        <div className="ql-head">
          <Eyebrow>{quality.eyebrow}</Eyebrow>
          <Display id="a3-quality">
            Behind every <Hi>batch.</Hi>
          </Display>
        </div>
        <div className="ql">
          <Panel className="ql-pic">
            <Parallax amount={8} style={{ position: 'absolute', inset: 0 }}>
              <Picture name="precision" sizes="(max-width: 900px) 92vw, 80vw" />
            </Parallax>
          </Panel>
          <Reveal as="ol" className="ql-cards" y={50}>
            {quality.points.map((pt, i) => (
              <Panel as="li" key={pt.title}>
                <span className="n">{pad(i + 1)}</span>
                <h3>{pt.title}</h3>
                <p>{pt.body}</p>
              </Panel>
            ))}
          </Reveal>
        </div>
      </Wrap>
    </Section>
  )
}

function Model() {
  const grid = useSpotlight<HTMLOListElement>()
  return (
    <Section tone="graphite" labelledBy="a3-model">
      <Wrap>
        <div className="md-head">
          <Eyebrow>The model</Eyebrow>
          <Display id="a3-model">
            Built on <Hi>four</Hi> steps.
          </Display>
        </div>
        <ol ref={grid} className="md">
          {model.map((v, i) => (
            <li key={v.title} className="md-card" data-spot data-lottie-hover>
              <span className="md-n">{pad(i + 1)}</span>
              <Lottie name={v.icon} accent={ORANGE} ink={TITANIUM} once size={56} />
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </li>
          ))}
        </ol>
      </Wrap>
    </Section>
  )
}

function Network() {
  return (
    <Section labelledBy="a3-network">
      <Wrap>
        <div className="nw">
          <div className="nw-pic">
            <Parallax amount={6} style={{ position: 'absolute', inset: 0 }}>
              <Picture name="port" sizes="100vw" />
            </Parallax>
          </div>
          <div className="nw-copy">
            <Eyebrow>{reach.eyebrow}</Eyebrow>
            <Display id="a3-network">
              Four hubs. <Hi>Always on.</Hi>
            </Display>
            <Lead>{reach.body}</Lead>
          </div>
          <div className="nw-table">
            <HubTable />
          </div>
        </div>
      </Wrap>
    </Section>
  )
}

function Process() {
  return (
    <Section tone="graphite" labelledBy="a3-process">
      <Wrap>
        <div className="pc-head">
          <Eyebrow>Process</Eyebrow>
          <Display id="a3-process">
            Filing <Hi>→</Hi> supply.
          </Display>
          <Lead>A capsule tracks a product through five checkpoints, with one team answering for every one.</Lead>
        </div>
        <DosageTimeline className="tl" steps={process} track="rgba(18,17,16,0.15)" line={ORANGE} capsule={[ORANGE, TITANIUM]} />
      </Wrap>
    </Section>
  )
}

function Partner() {
  return (
    <Section labelledBy="a3-partner">
      <Wrap className="pn">
        <Eyebrow>{partner.eyebrow}</Eyebrow>
        <h2 id="a3-partner" className="pn-title">
          {partner.title}
        </h2>
        <blockquote>
          <p>
            <Hi>“</Hi>
            {partner.quote}
            <Hi>”</Hi>
          </p>
          <footer>{partner.quoteBy}</footer>
        </blockquote>
        <Reveal as="ol" className="pn-cards" y={30}>
          {partner.cards.map((c, i) => (
            <Panel as="li" key={c.title}>
              <span className="n">{pad(i + 1)}</span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </Panel>
          ))}
        </Reveal>
        <Btn to="/partnerships/">
          Become a partner <Arrow />
        </Btn>
      </Wrap>
    </Section>
  )
}

function Faq() {
  return (
    <Section tone="graphite" labelledBy="a3-faq">
      <Wrap className="fq">
        <Eyebrow>Support</Eyebrow>
        <Display id="a3-faq">
          Questions, <Hi>answered.</Hi>
        </Display>
        <Accordion className="acc" items={faq} renderIndex={(i) => <span className="n">Q{pad(i + 1)}</span>} />
      </Wrap>
    </Section>
  )
}
