'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { primaryNav } from '@hrv/core/content'

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  // The menu belongs to the page it was opened on, so navigating closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const setOpen = (next: boolean) => setOpenOn(next ? pathname : null)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      setHidden(y > 480 && y > last + 2)
      if (y < last - 2) setHidden(false)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const current = (href: string) => (pathname.startsWith(href) ? 'page' : undefined)

  return (
    <>
      <header className={`site-header${pathname === '/' ? ' on-dark' : ''}${scrolled ? ' is-scrolled' : ''}${hidden && !open ? ' is-hidden' : ''}`}>
        <div className="wrap">
          <Link href="/" className="logo" aria-label="HRV Pharma home">
            {/* eslint-disable-next-line @next/next/no-img-element -- official raster logo */}
            <img src="/brand/hrv-mark.png" alt="HRV" width={348} height={122} />
          </Link>
          <nav className="nav" aria-label="Main">
            {primaryNav.map((l) => (
              <Link key={l.href} href={l.href} aria-current={current(l.href)}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="header-cta">
            <Link href="/careers/" className="btn btn-ghost">
              Join us
            </Link>
            <Link href="/contact-us/" className="btn btn-primary">
              Contact <span className="dot" aria-hidden="true" />
            </Link>
            <button type="button" className="menu-btn" aria-expanded={open} aria-controls="mobile-nav" aria-label="Open menu" onClick={() => setOpen(true)}>
              <span />
            </button>
          </div>
        </div>
      </header>
      {open ? (
        <div id="mobile-nav" className="mobile-nav" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className="menu-btn close" aria-label="Close menu" onClick={() => setOpen(false)}>
            ×
          </button>
          {[{ label: 'Home', href: '/' }, ...primaryNav, { label: 'Contact', href: '/contact-us/' }].map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </div>
      ) : null}
    </>
  )
}
