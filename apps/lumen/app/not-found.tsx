import Link from 'next/link'

export default function NotFound() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeContent: 'center', gap: 20, padding: 24, background: '#f4f5f3', color: '#101214', fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif', textAlign: 'center' }}>
      <p style={{ margin: 0, color: '#c2460e', fontWeight: 600 }}>Page not found</p>
      <h1 style={{ margin: 0, fontSize: 'clamp(2rem, 5vw, 4rem)', letterSpacing: '-0.04em', lineHeight: 1 }}>This page has moved or no longer exists.</h1>
      <p style={{ margin: 0, display: 'flex', gap: 24, justifyContent: 'center' }}>
        <Link href="/">Home</Link>
        <Link href="/newsroom/">Newsroom</Link>
        <Link href="/careers/">Careers</Link>
      </p>
    </main>
  )
}
