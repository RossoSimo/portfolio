export interface Post {
    slug: string;
    title: string;
    date: Date;
    summary: string;
}

const allPosts: Post[] = [
    {
        slug: "hello-world",
        title: "Hello, I'm Simone",
        date: new Date("2026-11-30"),
        summary: "Who I am.",
    },
];

export const posts = [...allPosts].sort((a, b) => b.date.getTime() - a.date.getTime());

export function postHref(slug: string) {
    return `/blog/${slug}`;
}

export function findPost(slug: string) {
    return posts.find((post) => post.slug === slug);
}
