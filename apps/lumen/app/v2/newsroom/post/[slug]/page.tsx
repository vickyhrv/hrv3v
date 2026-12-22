import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { archivePosts, getPost } from '@hrv/core/content'
import { StudioArticle } from '@/versions/studio/pages-people'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => archivePosts.map((p) => ({ slug: p.slug }))

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug, 'post')
  return post ? { title: post.title, description: post.summary, alternates: { canonical: `/newsroom/post/${post.slug}/` } } : {}
}

export default async function Page({ params }: Params) {
  const post = getPost((await params).slug, 'post')
  if (!post) notFound()
  return <StudioArticle post={post} />
}
