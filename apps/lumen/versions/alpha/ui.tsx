import Link from 'next/link'
import { createElement, type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode } from 'react'

export const base = '/v3'
export const href = (path = '/') => `${base}${path}`

export const ORANGE = '#EF5A24'
export const TITANIUM = '#3D3833'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

export function Wrap({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={cx('wrap', className)} style={style}>
      {children}
    </div>
  )
}

type Tone = 'carbon' | 'graphite' | 'white'

export function Section({ tone = 'carbon', className, children, id, label, labelledBy }: { tone?: Tone; className?: string; children: ReactNode; id?: string; label?: string; labelledBy?: string }) {
  return (
    <section id={id} className={cx('sec', `t-${tone}`, className)} aria-label={label} aria-labelledby={labelledBy}>
      {children}
    </section>
  )
}

export const Eyebrow = ({ children, className }: { children: ReactNode; className?: string }) => <p className={cx('eyebrow', className)}>{children}</p>

export function Display({ as: Tag = 'h2', children, id, className, style }: { as?: ElementType; children: ReactNode; id?: string; className?: string; style?: CSSProperties }) {
  return (
    <Tag id={id} className={cx('display', className)} style={style}>
      {children}
    </Tag>
  )
}

export const Hi = ({ children }: { children: ReactNode }) => <span className="hi">{children}</span>

export const Lead = ({ children, className }: { children: ReactNode; className?: string }) => <p className={cx('lead', className)}>{children}</p>

/** Hairline box with "+" crosshair corners. */
export function Panel({ as = 'div', className, children, ...rest }: { as?: ElementType; className?: string; children?: ReactNode } & HTMLAttributes<HTMLElement>) {
  return createElement(as, { className: cx('panel', className), ...rest }, children)
}

export const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M1 6h9.5M6.5 2 10.5 6l-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

/** Solid orange or hairline button; '#' and external targets render a plain anchor. */
export function Btn({ to, line = false, children, className }: { to: string; line?: boolean; children: ReactNode; className?: string }) {
  const cls = cx('btn', line ? 'btn-line' : 'btn-solid', className)
  if (to.startsWith('#') || !to.startsWith(base)) {
    return (
      <a href={to} className={cls}>
        {children}
      </a>
    )
  }
  return (
    <Link href={to} className={cls}>
      {children}
    </Link>
  )
}

export const Frame = ({ children, className }: { children: ReactNode; className?: string }) => <div className={cx('frame', className)}>{children}</div>

export const Fig = ({ children }: { children: ReactNode }) => (
  <span className="fig" aria-hidden="true">
    {children}
  </span>
)

export const pad = (n: number) => String(n).padStart(2, '0')
