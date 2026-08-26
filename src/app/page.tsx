import HomePage from "@/features/home/pages/home";
import { createPageMetadata, DEFAULT_DESCRIPTION } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Simone Rosso",
  description: DEFAULT_DESCRIPTION,
  pathname: "/",
  keywords: ["Simone Rosso", "Portfolio", "Software Engineer", "Fullstack Developer", "Rosso"],
});

export default HomePage;