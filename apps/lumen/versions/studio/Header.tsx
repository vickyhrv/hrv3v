'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRef } from 'react'
import { primaryNav, company } from '@hrv/core/content'
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from '@hrv/core/motion'
import { useMenu } from '@hrv/core/ui'
import { href, Pill } from './ui'

export function Header() {
  const pathname = usePathname()
  const { open, toggle, toggleRef, panelRef } = useMenu()
  const bar = useRef<HTMLElement>(null)
  const isActive = (path: string) => pathname.startsWith(href(path))

  useGSAP(
    () => {
      const el = bar.current
      if (!el) return
      gsap.from(el, { yPercent: -100, duration: 1, delay: 0.1, ease: 'expo.out' })
      if (prefersReducedMotion()) return
      const show = gsap.quickTo(el, 'yPercent', { duration: 0.5, ease: 'power3.out' })
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          el.dataset.scrolled = self.scroll() > 30 ? 'true' : 'false'
          show(self.direction === 1 && self.scroll() > 300 ? -120 : 0)
        },
      })
    },
    { scope: bar },
  )

  const all = [...primaryNav, { label: 'Contact', href: '/contact-us/' }]

  return (
    <>
      <header ref={bar} className="bar" data-scrolled="false">
        <Link href={href()} aria-label="HRV Pharma home" className="logo">
          {/* eslint-disable-next-line @next/next/no-img-element -- official raster logo */}
          <img src="/brand/hrv-mark.png" alt="HRV" width={80} height={28} />
        </Link>
        <nav className="nav" aria-label="Main">
          <ul>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={href(item.href)} aria-current={isActive(item.href) ? 'page' : undefined}>
                  <span className="a">{item.label}</span>
                  <span className="b" aria-hidden="true">
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Pill to={href('/contact-us/')} on="accent" className="cta">
          Let’s talk
        </Pill>
        <button ref={toggleRef} type="button" className="menu-btn" aria-expanded={open} aria-controls="s2-menu" onClick={toggle} data-open={open}>
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <i aria-hidden="true" />
          <i aria-hidden="true" />
        </button>
      </header>
      <div id="s2-menu" className="sheet" ref={panelRef} hidden={!open} data-lenis-prevent="">
        <nav aria-label="Mobile">
          <ul>
            {all.map((item, i) => (
              <li key={item.href}>
                <Link href={href(item.href)} aria-current={isActive(item.href) ? 'page' : undefined}>
                  {item.label}
                  <sup aria-hidden="true">
                    {i + 1}/{all.length}
                  </sup>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a href={`mailto:${company.email}`} className="mail">
          {company.email}
        </a>
      </div>
    </>
  )
}
