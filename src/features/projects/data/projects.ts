export interface ProjectLink {
    label: string;
    href: string;
}

export interface Project {
    slug: string;
    title: string;
    summary: string;
    period: string;
    technologies: string[];
    links?: ProjectLink[];
}

export const projects: Project[] = [
    {
        slug: "easycatasto",
        title: "Easycatasto",
        summary: "A production prop-tech platform that turns 3–4 hours of manual cadastral research into a task that takes seconds, used by ~200 real-estate agents.",
        period: "2024 - Present",
        technologies: ["Python", "Django", "PostgreSQL", "Celery", "Redis", "AWS", "Docker", "CI/CD"],
    },
    {
        slug: "autotrader-rosso",
        title: "Autotrader Rosso",
        summary: "An unattended paper-trading bot where Claude proposes trades and tested code decides what actually happens.",
        period: "Personal project",
        technologies: ["Finance", "AI Agents", "TypeScript", "Claude", "CI/CD"],
    },
    {
        slug: "restaurant-pos",
        title: "Restaurant Management & POS System",
        summary: "A desktop app for managing restaurant orders, with real-time updates over WebSockets and a map for delivery dispatch.",
        period: "Personal project",
        technologies: ["React", "Electron", "Express", "Prisma", "WebSockets"],
    },
];

export function projectHref(slug: string) {
    return `/projects/${slug}`;
}

export function getProject(slug: string) {
    const project = projects.find((item) => item.slug === slug);
    if (!project) {
        throw new Error(`Unknown project: ${slug}`);
    }
    return project;
}
