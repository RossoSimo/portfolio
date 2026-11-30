import HomePage from "@/features/home/pages/home";
import { createPageMetadata, DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: DEFAULT_TITLE,
  absoluteTitle: true,
  description: DEFAULT_DESCRIPTION,
  pathname: "/",
  keywords: ["Simone Rosso", "Portfolio", "Software Engineer", "Fullstack Developer", "Rosso"],
});

export default HomePage;