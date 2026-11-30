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
        date: new Date("2026-11-02"),
        summary: "Who I am.",
    },
    {
        slug: "autotrader",
        title: "I gave an AI a trading account, and a cage",
        date: new Date("2026-11-30"),
        summary: "A look at the engineering decisions that make an unattended AI agent safe to leave alone.",
    },
];

export const posts = [...allPosts].sort((a, b) => b.date.getTime() - a.date.getTime());

export function postHref(slug: string) {
    return `/blog/${slug}`;
}

export function findPost(slug: string) {
    return posts.find((post) => post.slug === slug);
}
