'use client'

import { useSyncExternalStore } from 'react'
import { Lottie, type LottieName } from '@hrv/core/motion'

export const ORANGE = '#EF5A24'
export const AMBER = '#F7931E'

const subscribe = (cb: () => void) => {
  const mo = new MutationObserver(cb)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => mo.disconnect()
}
const isDark = () => document.documentElement.dataset.theme === 'dark'

export const useDark = () => useSyncExternalStore(subscribe, isDark, () => false)

export function ThemeToggle() {
  const dark = useDark()
  const toggle = () => {
    const next = dark ? 'light' : 'dark'
    const root = document.documentElement
    root.classList.add('theme-shift')
    root.dataset.theme = next
    try {
      localStorage.setItem('hrv-theme', next)
    } catch {}
    window.setTimeout(() => root.classList.remove('theme-shift'), 450)
  }
  return (
    <button type="button" className="theme-btn" onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} aria-pressed={dark}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <circle className="sun" cx="12" cy="12" r="4.5" />
        <path className="rays" d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        <path className="moon" d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
      </svg>
    </button>
  )
}

/** Brand animation whose ink follows the active theme. */
export function BrandLottie({ name, className, label, once, size }: { name: LottieName; className?: string; label?: string; once?: boolean; size?: number }) {
  const dark = useDark()
  return <Lottie name={name} className={className} label={label} once={once} size={size} accent={ORANGE} ink={dark ? '#F2F0EC' : '#101214'} />
}
