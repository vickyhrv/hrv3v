import Link from 'next/link'
import { formatDate, postHref, featuredPosts, archivePosts, type Post } from '@hrv/core/content'
import { ExpandMedia, Reveal, ScrollProgress, SplitReveal } from '@hrv/core/motion'
import { Picture } from '@hrv/core/ui'
import { postImage } from '@/lib/post-art'
import { Arrow } from './Arrow'

export function Article({ post }: { post: Post }) {
  const image = postImage(post.slug)
  const pool = post.kind === 'article' ? featuredPosts : archivePosts
  const next = pool[(pool.findIndex((p) => p.slug === post.slug) + 1) % pool.length]
  return (
    <article>
      <ScrollProgress />
      <header className="page-hero wrap">
        <Link className="back" href={post.kind === 'article' ? '/newsroom/' : '/newsroom/#archive'}>
          {post.kind === 'article' ? 'Newsroom' : 'News archive'}
        </Link>
        <p className="kicker" style={{ marginTop: 32 }}>
          {post.date ? <time dateTime={post.date}>{formatDate(post.date)}</time> : post.category}
        </p>
        <SplitReveal as="h1" className="h1 is-long" onScroll={false} by="lines">
          {post.title}
        </SplitReveal>
        {post.kind === 'article' && post.summary ? <p className="lead">{post.summary}</p> : null}
      </header>
      {image ? (
        <ExpandMedia className="page-media">
          <Picture name={image} priority sizes="100vw" />
        </ExpandMedia>
      ) : null}
      <Reveal className="section-tight wrap">
        <div className="prose" style={{ marginInline: 'auto' }} dangerouslySetInnerHTML={{ __html: post.body }} />
      </Reveal>
      {next && next.slug !== post.slug ? (
        <div className="wrap section-tight">
          <Link href={postHref(next)} className="card has-art next-story" data-tilt="3" data-cursor="Next">
            <Picture className="card-art" name={postImage(next.slug)} sizes="100vw" alt="" />
            <span className="kicker">Up next</span>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 24 }}>
              <p className="h2">{next.title}</p>
              <span className="card-arrow">
                <Arrow />
              </span>
            </div>
          </Link>
        </div>
      ) : null}
    </article>
  )
}
