'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { company, primaryNav } from '@hrv/core/content'
import { useMenu } from '@hrv/core/ui'
import { Arrow, Btn, href, pad } from './ui'

export function Header() {
  const pathname = usePathname()
  const { open, toggle, toggleRef, panelRef } = useMenu()
  const isActive = (path: string) => pathname.startsWith(href(path))
  const all = [...primaryNav, { label: 'Contact', href: '/contact-us/' }]

  return (
    <>
      <header className="bar">
        <Link href={href()} aria-label="HRV Pharma home" className="logo">
          {/* eslint-disable-next-line @next/next/no-img-element -- official raster logo */}
          <img src="/brand/hrv-mark.png" alt="HRV" width={69} height={24} />
        </Link>
        <nav className="nav" aria-label="Main">
          <ul>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={href(item.href)} aria-current={isActive(item.href) ? 'page' : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Btn to={href('/contact-us/')} className="cta">
          Enquire <Arrow />
        </Btn>
        <button ref={toggleRef} type="button" className="menu-btn" aria-expanded={open} aria-controls="a3-menu" onClick={toggle}>
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span aria-hidden="true">{open ? 'Close' : 'Menu'}</span>
        </button>
      </header>
      <div id="a3-menu" className="sheet" ref={panelRef} hidden={!open} data-lenis-prevent="">
        <nav aria-label="Mobile">
          <ul>
            {all.map((item, i) => (
              <li key={item.href}>
                <Link href={href(item.href)} aria-current={isActive(item.href) ? 'page' : undefined}>
                  <span className="n" aria-hidden="true">
                    {pad(i + 1)}
                  </span>
                  {item.label}
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a href={`mailto:${company.email}`}>{company.email}</a>
      </div>
    </>
  )
}
