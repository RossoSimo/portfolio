import { Stagger, StaggerItem } from "@/components/animations/stagger";
import { Section } from "@/components/ui/layout";
import ProjectCard from "@/features/projects/components/project-card";
import { projects } from "@/features/projects/data/projects";
import SectionHeader from "@/features/shared/components/section-header";

const FEATURED_COUNT = 2;

export default function HomeFeaturedProjects() {
    return (
        <Section className="flex flex-col gap-4">
            <SectionHeader title="Featured projects" href="/projects" linkLabel="All projects" />
            <Stagger as="ul" className="grid gap-4 sm:grid-cols-2">
                {projects.slice(0, FEATURED_COUNT).map((project) => (
                    <StaggerItem as="li" key={project.slug}>
                        <ProjectCard project={project} />
                    </StaggerItem>
                ))}
            </Stagger>
        </Section>
    );
}
