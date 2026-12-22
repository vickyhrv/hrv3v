import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { archivePosts, getPost } from '@hrv/core/content'
import { Article } from '@/components/Article'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => archivePosts.map((p) => ({ slug: p.slug }))

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug, 'post')
  return post ? { title: post.title, description: post.summary } : {}
}

export default async function PostPage({ params }: Params) {
  const post = getPost((await params).slug, 'post')
  if (!post) notFound()
  return <Article post={post} />
}
