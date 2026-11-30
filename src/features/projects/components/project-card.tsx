import { projectHref, type Project } from "@/features/projects/data/projects";
import LinkCard from "@/features/shared/components/link-card";
import TagList from "@/features/shared/components/tag-list";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <LinkCard
      href={projectHref(project.slug)}
      title={project.title}
      summary={project.summary}
      meta={project.period}
    >
      <TagList tags={project.technologies} />
    </LinkCard>
  );
}
