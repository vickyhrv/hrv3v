'use client'

import { usePathname } from 'next/navigation'

const kits = ['v2', 'v3'] as const

/** Fixed floater to compare the existing site with the three redesigns on the same page. Full loads: each version has its own layout and styles. */
export function VersionSwitcher() {
  const pathname = usePathname()
  const kit = kits.find((k) => pathname === `/${k}` || pathname.startsWith(`/${k}/`))
  const page = kit ? pathname.slice(kit.length + 1) || '/' : pathname
  const current = kit ?? 'v1'
  const options = [
    { id: 'existing', label: 'Existing', short: 'Old', href: `/existing${page}` },
    { id: 'enhanced', label: 'Enhanced', short: 'Old+', href: `/enhanced${page}` },
    { id: 'v1', label: 'Version 1', short: 'V1', href: page },
    { id: 'v2', label: 'Version 2', short: 'V2', href: `/v2${page}` },
    { id: 'v3', label: 'Version 3', short: 'V3', href: `/v3${page}` },
  ]

  return (
    <nav className="vswitch" aria-label="Site version">
      {options.map((o) => (
        <a key={o.id} className="vswitch-opt" href={o.href} aria-label={o.label} aria-current={o.id === current ? 'true' : undefined}>
          <span className="vswitch-full">{o.label}</span>
          <span className="vswitch-short" aria-hidden="true">
            {o.short}
          </span>
        </a>
      ))}
    </nav>
  )
}
