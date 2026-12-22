import type { Metadata } from 'next'
import Link from 'next/link'
import { featuredPosts, archivePosts, postHref, formatDate } from '@hrv/core/content'
import type { ImageName } from '@hrv/core/images'
import { Stagger } from '@hrv/core/motion'
import { Picture } from '@hrv/core/ui'
import { PageHero } from '@/components/blocks'

export const metadata: Metadata = { title: 'Newsroom', description: 'Stories, group news and the HRV Pharma news archive.' }

const art: ImageName[] = ['sealing', 'port', 'microscope']

export default function NewsroomPage() {
  return (
    <>
      <PageHero kicker="Newsroom" title="Stories from the people who keep medicines moving." />
      <section className="section-tight wrap">
        <Stagger className="news-grid">
          {featuredPosts.map((p, i) => (
            <Link key={p.slug} href={postHref(p)} className="news-card">
              <div className="thumb">
                <Picture name={art[i] ?? 'tablets'} sizes="(min-width: 900px) 33vw, 100vw" priority={i === 0} />
              </div>
              <span className="kicker">{p.category}</span>
              <h2 className="h3">{p.title}</h2>
              <p className="body">{p.summary}</p>
            </Link>
          ))}
        </Stagger>
      </section>
      <section id="archive" className="section wrap" aria-labelledby="archive-title" style={{ scrollMarginTop: 96 }}>
        <h2 id="archive-title" className="h2" style={{ marginBottom: 40 }}>
          News archive
        </h2>
        <ul className="archive">
          {archivePosts.map((p) => (
            <li key={p.slug}>
              <Link href={postHref(p)}>
                <time dateTime={p.date ?? undefined}>{formatDate(p.date)}</time>
                <span>{p.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
