'use client'

import { useRef, type ElementType, type ReactNode } from 'react'
import { gsap, SplitText, useGSAP, prefersReducedMotion } from './gsap'

type Props = {
  as?: ElementType
  children: ReactNode
  className?: string
  /** Animate when scrolled into view instead of on mount. */
  onScroll?: boolean
  delay?: number
  by?: 'lines' | 'words' | 'chars'
  id?: string
}

/** Masked line/word reveal built on GSAP SplitText with autoSplit for font loads and resizes. */
export function SplitReveal({ as: Tag = 'h2', children, className, onScroll = true, delay = 0, by = 'lines', id }: Props) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      const split = SplitText.create(el, {
        type: by === 'chars' ? 'chars,words,lines' : by === 'words' ? 'words,lines' : 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit(self) {
          const targets = by === 'chars' ? self.chars : by === 'words' ? self.words : self.lines
          return gsap.from(targets, {
            yPercent: 110,
            duration: 1.2,
            delay,
            stagger: by === 'chars' ? 0.018 : by === 'words' ? 0.045 : 0.1,
            ease: 'expo.out',
            scrollTrigger: onScroll ? { trigger: el, start: 'top 85%', once: true } : undefined,
          })
        },
      })
      gsap.set(el, { autoAlpha: 1 })
      return () => split.revert()
    },
    { scope: ref, dependencies: [by, delay, onScroll] },
  )

  return (
    <Tag ref={ref} className={className} id={id} data-split>
      {children}
    </Tag>
  )
}
