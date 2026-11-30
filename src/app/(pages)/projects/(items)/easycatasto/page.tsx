import { createPageMetadata } from '@/lib/seo';
import { getProject, projectHref } from '@/features/projects/data/projects';
import EasycatastoPage from '@/features/projects/pages/easycatasto';

const project = getProject('easycatasto');

export const metadata = createPageMetadata({
  title: project.title,
  description: project.summary,
  pathname: projectHref(project.slug),
});

export default EasycatastoPage;
