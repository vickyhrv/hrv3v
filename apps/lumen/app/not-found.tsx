import Link from 'next/link'

const boot = `try{var t=localStorage.getItem('hrv-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`

export default function NotFound() {
  return (
    <main className="nf">
      <script dangerouslySetInnerHTML={{ __html: boot }} />
      <p className="nf-kicker">Page not found</p>
      <h1>This page has moved or no longer exists.</h1>
      <p className="nf-links">
        <Link href="/">Home</Link>
        <Link href="/newsroom/">Newsroom</Link>
        <Link href="/careers/">Careers</Link>
      </p>
    </main>
  )
}
