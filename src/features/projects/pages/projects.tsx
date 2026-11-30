import { Stagger, StaggerItem } from "@/components/animations/stagger";
import { PagePanel } from "@/components/ui/layout";
import { Heading, Text } from "@/components/ui/typography";
import ProjectCard from "@/features/projects/components/project-card";
import { projects } from "@/features/projects/data/projects";

export default function ProjectsPage() {
  return (
    <PagePanel className="flex flex-col gap-6 px-6 py-8 sm:px-8 sm:py-10">
      <Heading as="h1" size="xl">Projects</Heading>
      <Text tone="subtle">Things I have designed and built.</Text>
      <Stagger as="ul" className="grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <StaggerItem as="li" key={project.slug}>
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </Stagger>
    </PagePanel>
  );
}
