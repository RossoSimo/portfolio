import { Stagger, StaggerItem } from "@/components/animations/stagger";
import { Section } from "@/components/ui/layout";
import PostCard from "@/features/blog/components/post-card";
import { posts } from "@/features/blog/data/posts";
import SectionHeader from "@/features/shared/components/section-header";

const LATEST_COUNT = 2;

export default function HomeLatestPosts() {
    if (posts.length === 0) {
        return null;
    }

    return (
        <Section className="flex flex-col gap-4">
            <SectionHeader title="Latest posts" href="/blog" linkLabel="All posts" />
            <Stagger as="ul" className="grid gap-4 sm:grid-cols-2">
                {posts.slice(0, LATEST_COUNT).map((post) => (
                    <StaggerItem as="li" key={post.slug}>
                        <PostCard post={post} />
                    </StaggerItem>
                ))}
            </Stagger>
        </Section>
    );
}
