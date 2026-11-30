import { createPageMetadata } from '@/lib/seo';
import { getProject, projectHref } from '@/features/projects/data/projects';
import RestaurantPosPage from '@/features/projects/pages/restaurant-pos';

const project = getProject('restaurant-pos');

export const metadata = createPageMetadata({
  title: project.title,
  description: project.summary,
  pathname: projectHref(project.slug),
});

export default RestaurantPosPage;
