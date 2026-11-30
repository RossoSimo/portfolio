import ProjectLayout from "@/features/projects/components/project-layout";
import Content from "@/features/projects/content/easycatasto.mdx";
import { getProject } from "@/features/projects/data/projects";

const project = getProject("easycatasto");

export default function EasycatastoPage() {
  return (
    <ProjectLayout project={project}>
      <Content />
    </ProjectLayout>
  );
}
