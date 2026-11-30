import type { MetadataRoute } from 'next';

import { postHref, posts } from '@/features/blog/data/posts';
import { projectHref, projects } from '@/features/projects/data/projects';
import { absoluteUrl } from '@/lib/seo';

const STATIC_PATHS = ['/', '/work', '/projects', '/blog'];

// Generated once at build time (required by the static export).
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...STATIC_PATHS.map((pathname) => ({ url: absoluteUrl(pathname) })),
    ...projects.map((project) => ({ url: absoluteUrl(projectHref(project.slug)) })),
    ...posts.map((post) => ({ url: absoluteUrl(postHref(post.slug)), lastModified: post.date })),
  ];
}
