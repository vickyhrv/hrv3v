import type { Metadata } from 'next'
import Link from 'next/link'
import { featuredPosts, archivePosts, postHref } from '@hrv/core/content'
import { postImage } from '@/lib/post-art'
import { Stagger, ZoomOnScroll } from '@hrv/core/motion'
import { Picture } from '@hrv/core/ui'
import { Arrow, Head, PageHero } from '@/components/blocks'
import { Archive } from '@/components/interactive'

export const metadata: Metadata = { title: 'Newsroom', description: 'Stories, group news and the HRV Pharma news archive.' }

export default function NewsroomPage() {
  const [lead, ...rest] = featuredPosts
  return (
    <>
      <PageHero kicker="Newsroom" title="Stories from the people who keep medicines moving." />
      <section className="section-tight wrap" aria-label="Featured stories">
        <Link href={postHref(lead)} className="lead-story" data-cursor="Read">
          <ZoomOnScroll className="lead-story-art">
            <Picture name={postImage(lead.slug)} sizes="100vw" priority />
          </ZoomOnScroll>
          <div className="lead-story-copy">
            <span className="kicker">{lead.category}</span>
            <h2 className="h2">{lead.title}</h2>
            <p className="body">{lead.summary}</p>
            <span className="card-arrow">
              <Arrow />
            </span>
          </div>
        </Link>
        <Stagger className="news-grid two">
          {rest.map((p, i) => (
            <Link key={p.slug} href={postHref(p)} className="news-card" data-cursor="Read">
              <div className="thumb" data-tilt="5">
                <Picture name={postImage(p.slug)} sizes="(min-width: 900px) 50vw, 100vw" />
              </div>
              <span className="kicker">{p.category}</span>
              <h2 className="h3">{p.title}</h2>
              <p className="body">{p.summary}</p>
            </Link>
          ))}
        </Stagger>
      </section>
      <section id="archive" className="section wrap" aria-labelledby="archive-title" style={{ scrollMarginTop: 96 }}>
        <Head id="archive-title" title="News archive" />
        <Archive posts={archivePosts.map(({ slug, kind, title, date }) => ({ slug, kind, title, date }))} />
      </section>
    </>
  )
}
