import { createPageMetadata } from '@/lib/seo';
import ProjectsPage from '@/features/projects/pages/projects';

export const metadata = createPageMetadata({
  title: 'Projects',
  description: 'Things I have designed and built.',
  pathname: '/projects',
});

export default ProjectsPage;
