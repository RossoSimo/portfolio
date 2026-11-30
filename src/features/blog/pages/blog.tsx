import { Stagger, StaggerItem } from "@/components/animations/stagger";
import { PagePanel } from "@/components/ui/layout";
import { Heading, Text } from "@/components/ui/typography";
import PostCard from "@/features/blog/components/post-card";
import { posts } from "@/features/blog/data/posts";

export default function BlogPage() {
  return (
    <PagePanel className="flex flex-col gap-6 px-6 py-8 sm:px-8 sm:py-10">
      <Heading as="h1" size="xl">Blog</Heading>
      <Text tone="subtle">Notes on software, projects and what I&apos;m learning.</Text>
      {posts.length === 0 ? (
        <Text>Posts coming soon.</Text>
      ) : (
        <Stagger as="ul" className="flex flex-col gap-4">
          {posts.map((post) => (
            <StaggerItem as="li" key={post.slug}>
              <PostCard post={post} />
            </StaggerItem>
          ))}
        </Stagger>
      )}
    </PagePanel>
  );
}
