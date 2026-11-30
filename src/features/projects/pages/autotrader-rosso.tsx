import ProjectLayout from "@/features/projects/components/project-layout";
import Content from "@/features/projects/content/autotrader-rosso.mdx";
import { getProject } from "@/features/projects/data/projects";

const project = getProject("autotrader-rosso");

export default function AutotraderRossoPage() {
  return (
    <ProjectLayout project={project}>
      <Content />
    </ProjectLayout>
  );
}
