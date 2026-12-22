import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { featuredPosts, getPost } from '@hrv/core/content'
import { Article } from '@/components/Article'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => featuredPosts.map((p) => ({ slug: p.slug }))

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug, 'article')
  return post ? { title: post.title, description: post.summary } : {}
}

export default async function ArticlePage({ params }: Params) {
  const post = getPost((await params).slug, 'article')
  if (!post) notFound()
  return <Article post={post} />
}
