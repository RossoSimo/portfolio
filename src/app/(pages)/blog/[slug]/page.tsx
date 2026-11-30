import type { Metadata } from 'next';

import { createPageMetadata } from '@/lib/seo';
import { findPost, postHref, posts } from '@/features/blog/data/posts';
import PostPage from '@/features/blog/pages/post';

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) {
    return {};
  }

  return createPageMetadata({
    title: post.title,
    description: post.summary,
    pathname: postHref(post.slug),
    type: 'article',
  });
}

export default async function Page({ params }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params;
  return <PostPage slug={slug} />;
}
