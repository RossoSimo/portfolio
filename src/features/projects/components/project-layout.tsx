import Link from "next/link";
import type { ReactNode } from "react";

import { PagePanel } from "@/components/ui/layout";
import { Heading, Text } from "@/components/ui/typography";
import type { Project } from "@/features/projects/data/projects";
import TagList from "@/features/shared/components/tag-list";

interface ProjectLayoutProps {
  project: Project;
  children: ReactNode;
}

export default function ProjectLayout({ project, children }: ProjectLayoutProps) {
  return (
    <PagePanel className="flex flex-col gap-6 px-6 py-8 sm:px-8 sm:py-10">
      <Link
        href="/projects"
        className="w-fit text-sm font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline dark:text-slate-400 dark:hover:text-slate-100"
      >
        ← All projects
      </Link>

      <header className="flex flex-col gap-3">
        <Text size="sm" tone="subtle">{project.period}</Text>
        <Heading as="h1" size="xl">{project.title}</Heading>
        <Text size="lg">{project.summary}</Text>
        <TagList tags={project.technologies} />
        {project.links && (
          <ul className="flex flex-wrap gap-4">
            {project.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium underline underline-offset-4"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </header>

      <article className="flex flex-col gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        {children}
      </article>
    </PagePanel>
  );
}
