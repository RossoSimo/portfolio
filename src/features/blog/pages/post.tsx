import Link from "next/link";
import { notFound } from "next/navigation";

import { PagePanel } from "@/components/ui/layout";
import { Heading, Text } from "@/components/ui/typography";
import { findPost } from "@/features/blog/data/posts";
import { formatFullDate } from "@/lib/date";

interface PostPageProps {
  slug: string;
}

export default async function PostPage({ slug }: PostPageProps) {
  const post = findPost(slug);
  if (!post) {
    notFound();
  }

  const { default: Content } = await import(`@/features/blog/posts/${slug}.mdx`);

  return (
    <PagePanel className="flex flex-col gap-6 px-6 py-8 sm:px-8 sm:py-10">
      <Link
        href="/blog"
        className="w-fit text-sm font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline dark:text-slate-400 dark:hover:text-slate-100"
      >
        ← All posts
      </Link>

      <header className="flex flex-col gap-3">
        <Text size="sm" tone="subtle">
          <time dateTime={post.date.toISOString().slice(0, 10)}>{formatFullDate(post.date)}</time>
        </Text>
        <Heading as="h1" size="xl">{post.title}</Heading>
      </header>

      <article className="flex flex-col gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <Content />
      </article>
    </PagePanel>
  );
}
