import Link from 'next/link'
import type { CSSProperties, ElementType, ReactNode } from 'react'

/* Studio: paper, HRV orange, poster type (Anton) with Instrument Serif italics. */

export const base = '/v2'
export const href = (path = '/') => `${base}${path}`

type Tone = 'paper' | 'cream' | 'ink' | 'accent' | 'hot'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

export function Wrap({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={cx('wrap', className)} style={style}>
      {children}
    </div>
  )
}

/** Sections tuck under the previous one with rounded shoulders. */
export function Section({ tone = 'paper', lift = true, className, children, id, label, labelledBy, style }: { tone?: Tone; lift?: boolean; className?: string; children: ReactNode; id?: string; label?: string; labelledBy?: string; style?: CSSProperties }) {
  return (
    <section id={id} className={cx('sec', `t-${tone}`, lift && 'lift', className)} aria-label={label} aria-labelledby={labelledBy} style={style}>
      {children}
    </section>
  )
}

export function Kicker({ children, id, className }: { children: ReactNode; id?: string; className?: string }) {
  return (
    <p id={id} className={cx('kicker', className)}>
      {children}
    </p>
  )
}

export function Display({ as: Tag = 'h2', children, id, className, style }: { as?: ElementType; children: ReactNode; id?: string; className?: string; style?: CSSProperties }) {
  return (
    <Tag id={id} className={cx('display', className)} style={style}>
      {children}
    </Tag>
  )
}

export const It = ({ children }: { children: ReactNode }) => <em className="it">{children}</em>

export const Lead = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
  <p className="lead" style={style}>
    {children}
  </p>
)

export const Tag = ({ children, className }: { children: ReactNode; className?: string }) => <span className={cx('tag', className)}>{children}</span>

export const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
)

/** Pill button whose dot opens into an arrow on hover. */
export function Pill({ to, on = 'ink', children, className, external }: { to: string; on?: 'ink' | 'accent' | 'paper'; children: ReactNode; className?: string; external?: boolean }) {
  const inner = (
    <>
      {children}
      <span className="dot">
        <Arrow />
      </span>
    </>
  )
  const cls = cx('pill', `on-${on}`, className)
  return external || to.startsWith('#') ? (
    <a className={cls} href={to} target={to.endsWith('.pdf') ? '_blank' : undefined} rel="noopener">
      {inner}
    </a>
  ) : (
    <Link className={cls} href={to}>
      {inner}
    </Link>
  )
}

export function Frame({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={cx('frame', className)} style={style}>
      {children}
    </div>
  )
}
