import { createPageMetadata } from '@/lib/seo';
import WorkPage from '@/features/work/pages/work';

export const metadata = createPageMetadata({
  title: 'Work',
  description: 'My work experience and career so far.',
  pathname: '/work',
});

export default WorkPage;