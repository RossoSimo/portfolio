import ProjectLayout from "@/features/projects/components/project-layout";
import Content from "@/features/projects/content/restaurant-pos.mdx";
import { getProject } from "@/features/projects/data/projects";

const project = getProject("restaurant-pos");

export default function RestaurantPosPage() {
  return (
    <ProjectLayout project={project}>
      <Content />
    </ProjectLayout>
  );
}
