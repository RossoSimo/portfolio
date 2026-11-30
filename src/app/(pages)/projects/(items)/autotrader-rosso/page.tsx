import { createPageMetadata } from '@/lib/seo';
import { getProject, projectHref } from '@/features/projects/data/projects';
import AutotraderRossoPage from '@/features/projects/pages/autotrader-rosso';

const project = getProject('autotrader-rosso');

export const metadata = createPageMetadata({
  title: project.title,
  description: project.summary,
  pathname: projectHref(project.slug),
});

export default AutotraderRossoPage;
