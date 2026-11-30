import { postHref, type Post } from "@/features/blog/data/posts";
import LinkCard from "@/features/shared/components/link-card";
import { formatFullDate } from "@/lib/date";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <LinkCard
      href={postHref(post.slug)}
      title={post.title}
      summary={post.summary}
      meta={formatFullDate(post.date)}
    />
  );
}
