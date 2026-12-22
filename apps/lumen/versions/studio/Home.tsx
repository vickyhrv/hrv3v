'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { about, countries, home } from '@hrv/core/content'
import { CountUp, gsap, Lottie, Parallax, prefersReducedMotion, Reveal, ScrubWords, useGSAP } from '@hrv/core/motion'
import { Accordion, LocalTime, Marquee, Picture } from '@hrv/core/ui'
import { faq, hubs, model, partner, portfolio, reach, stats } from '../content'
import { Display, Frame, href, It, Kicker, Lead, Pill, Section, Wrap } from './ui'

const ACCENT = '#EF5A24'
const PAPER = '#FAFAF7'

export function StudioHome() {
  return (
    <>
      <Hero />
      <Index />
      <About />
      <Process />
      <Partner />
      <Reach />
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
      gsap
        .timeline({ delay: 0.1 })
        .from(el.querySelectorAll('[data-line] > span'), { yPercent: 110, stagger: 0.08, duration: 1.1, ease: 'expo.out' })
        .fromTo(el.querySelector('[data-reveal]'), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' }, 0.1)
        .from(el.querySelectorAll('[data-fade]'), { opacity: 0, y: 16, stagger: 0.06 }, 0.6)
      gsap.to(el.querySelector('[data-reveal] picture'), { scale: 1.12, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="h2-hero" aria-labelledby="s2-hero">
      <Wrap className="h2-grid">
        <div className="h2-copy">
          <div data-fade>
            <Kicker>The IP-led pharma company</Kicker>
          </div>
          <h1 id="s2-hero" className="h2-title">
            <span className="line" data-line>
              <span>When a plant</span>
            </span>
            <span className="line" data-line>
              <span>stops, supply</span>
            </span>
            <span className="line" data-line>
              <span>
                <It>shouldn’t.</It>
              </span>
            </span>
          </h1>
          <p className="h2-lead" data-fade>
            {home.hero.lead}
          </p>
          <div className="h2-ctas" data-fade>
            <Pill to={href('/products/')} on="accent">
              Explore products
            </Pill>
            <Pill to={href('/contact-us/')}>Talk to our team</Pill>
          </div>
        </div>
        <figure className="h2-figure">
          <div className="h2-pic" data-reveal>
            <Picture name="cleanroom" sizes="(max-width: 900px) 92vw, 42vw" priority />
          </div>
          <figcaption data-fade>
            <span>01</span> Sterile filling at a qualified partner site
          </figcaption>
        </figure>
      </Wrap>
      <Wrap className="h2-facts">
        <dl>
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </Wrap>
      <div className="h2-ticker">
        <Marquee items={['APIs', 'Pellets', 'IV therapy', 'Regulatory filings', 'Two sites per molecule', 'One team']} duration={30} />
      </div>
    </section>
  )
}

function Index() {
  return (
    <Section tone="paper" labelledBy="s2-index">
      <Wrap className="ix-head">
        <div>
          <Kicker>Portfolio</Kicker>
          <Display id="s2-index">
            Four lines, <It>one dossier</It>
          </Display>
        </div>
        <Lead style={{ maxWidth: '24rem' }}>From the first filing to the finished product, with one team answering for both.</Lead>
      </Wrap>
      <ul className="ix">
        {portfolio.map((p, i) => (
          <li key={p.id}>
            <Link href={href(p.id === 'filing' ? '/services/' : `/products/#${p.id}`)} className="ix-panel">
              <Picture name={p.image} sizes="(max-width: 900px) 100vw, 50vw" />
              <span className="ix-num">0{i + 1}</span>
              <span className="ix-body">
                <span className="ix-title">{p.title}</span>
                <span className="ix-text">{p.body}</span>
                <span className="ix-go">View {p.tag} →</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function About() {
  return (
    <Section tone="cream" labelledBy="s2-about">
      <Wrap className="ab">
        <div className="ab-sticky">
          <Kicker id="s2-about">Who we are</Kicker>
          <ScrubWords as="h2" className="ab-statement" dim={0.2}>
            {about.title}
          </ScrubWords>
          <Pill to={href('/about-us/')}>Read our story</Pill>
        </div>
        <div className="ab-flow">
          <Frame className="ab-pic">
            <Parallax amount={8} style={{ position: 'absolute', inset: 0 }}>
              <Picture name="team" sizes="(max-width: 900px) 92vw, 46vw" />
            </Parallax>
          </Frame>
          <Lead>{home.model.lead}</Lead>
          <div className="ab-where">
            <h3>Where we work</h3>
            <ul>
              {countries.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </Wrap>
    </Section>
  )
}

function Process() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el || prefersReducedMotion()) return
      gsap.fromTo(el.querySelector('[data-bar]'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 75%', end: 'bottom 60%', scrub: true } })
    },
    { scope: root },
  )

  return (
    <Section tone="ink" labelledBy="s2-process">
      <Wrap>
        <div className="pr-head">
          <Kicker className="k-paper">How we work</Kicker>
          <Display id="s2-process">
            File, qualify, <It>review, answer.</It>
          </Display>
        </div>
        <div ref={root} className="pr">
          <div className="pr-track" aria-hidden="true">
            <span data-bar />
          </div>
          <ol>
            {model.map((v, i) => (
              <li key={v.title} data-lottie-hover>
                <span className="pr-n">0{i + 1}</span>
                <Lottie name={v.icon} accent={ACCENT} ink={PAPER} once size={48} className="icon" />
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Wrap>
    </Section>
  )
}

function Partner() {
  return (
    <Section tone="paper" labelledBy="s2-partner">
      <Wrap className="pt">
        <Frame className="pt-pic">
          <Parallax amount={8} style={{ position: 'absolute', inset: 0 }}>
            <Picture name="colleagues" sizes="(max-width: 900px) 92vw, 40vw" />
          </Parallax>
        </Frame>
        <div className="pt-copy">
          <Kicker>{partner.eyebrow}</Kicker>
          <h2 id="s2-partner" className="pt-title">
            {partner.title}
          </h2>
          <blockquote>
            <p>“{partner.quote}”</p>
            <footer>{partner.quoteBy}</footer>
          </blockquote>
          <Reveal as="ol" className="pt-cards" y={30}>
            {partner.cards.map((c, i) => (
              <li key={c.title}>
                <span>0{i + 1}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </li>
            ))}
          </Reveal>
          <Pill to="/partnerships/" on="accent" external>
            Become a partner
          </Pill>
        </div>
      </Wrap>
    </Section>
  )
}

function Reach() {
  return (
    <Section tone="cream" labelledBy="s2-reach">
      <Wrap>
        <div className="rc-head">
          <div>
            <Kicker>{reach.eyebrow}</Kicker>
            <Display id="s2-reach">
              Four hubs, <It>one network</It>
            </Display>
          </div>
          <Lead>{reach.body}</Lead>
        </div>
        <ul className="rc-list">
          {hubs.map((o, i) => (
            <li key={o.city}>
              <span className="rc-n">0{i + 1}</span>
              <h3>{o.city}</h3>
              <p>{o.role}</p>
              <LocalTime tz={o.tz} className="rc-time" />
            </li>
          ))}
        </ul>
      </Wrap>
      <div className="rc-band">
        <Marquee items={countries} duration={34} />
      </div>
    </Section>
  )
}

function Faq() {
  return (
    <Section tone="paper" labelledBy="s2-faq" className="pad-end">
      <Wrap className="fq">
        <div>
          <Kicker>FAQ</Kicker>
          <Display id="s2-faq">
            Questions, <It>answered</It>
          </Display>
          <Lead>Still unsure? Our team answers every enquiry directly.</Lead>
        </div>
        <Accordion className="acc" items={faq} />
      </Wrap>
    </Section>
  )
}
