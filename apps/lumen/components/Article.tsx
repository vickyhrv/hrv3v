import Link from 'next/link'
import { formatDate, postHref, featuredPosts, type Post } from '@hrv/core/content'
import type { ImageName } from '@hrv/core/images'
import { SplitReveal, ImageReveal } from '@hrv/core/motion'
import { Picture } from '@hrv/core/ui'

const art: Record<string, ImageName> = {
  'the-boos-the-fire-and-the-voice-that-kept-count': 'sealing',
  'licensed-in-germany-ready-for-europe': 'port',
  'keeping-clinical-trials-on-schedule': 'microscope',
}

export function Article({ post }: { post: Post }) {
  const image = art[post.slug]
  const next = post.kind === 'article' ? featuredPosts[(featuredPosts.findIndex((p) => p.slug === post.slug) + 1) % featuredPosts.length] : null
  return (
    <article>
      <header className="page-hero wrap">
        <Link className="back" href={post.kind === 'article' ? '/newsroom/' : '/newsroom/#archive'}>
          {post.kind === 'article' ? 'Newsroom' : 'News archive'}
        </Link>
        <p className="kicker" style={{ marginTop: 32 }}>
          {post.date ? <time dateTime={post.date}>{formatDate(post.date)}</time> : post.category}
        </p>
        <SplitReveal as="h1" className="h1" onScroll={false} by="lines">
          {post.title}
        </SplitReveal>
        {post.kind === 'article' && post.summary ? <p className="lead">{post.summary}</p> : null}
      </header>
      {image ? (
        <ImageReveal className="page-media" from="center">
          <Picture name={image} priority sizes="100vw" />
        </ImageReveal>
      ) : null}
      <div className="section-tight wrap">
        <div className="prose" style={{ marginInline: 'auto' }} dangerouslySetInnerHTML={{ __html: post.body }} />
      </div>
      {next ? (
        <Link href={postHref(next)} className="wrap section-tight" style={{ display: 'block' }}>
          <span className="kicker">Up next</span>
          <p className="h2" style={{ marginTop: 12, maxWidth: '20ch' }}>
            {next.title}
          </p>
        </Link>
      ) : null}
    </article>
  )
}
