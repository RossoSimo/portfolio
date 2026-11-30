import { createPageMetadata } from '@/lib/seo';
import BlogPage from '@/features/blog/pages/blog';

export const metadata = createPageMetadata({
  title: 'Blog',
  description: "Notes on software, projects and what I'm learning.",
  pathname: '/blog',
});

export default BlogPage;
