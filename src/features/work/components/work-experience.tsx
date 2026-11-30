import Reveal from "@/components/animations/reveal";
import { Heading, Text } from "@/components/ui/typography";
import TagList from "@/features/shared/components/tag-list";
import CompanyLogo from "@/features/work/components/company-logo";
import { workExperiences } from "@/features/work/data/work";
import { formatDateRange } from "@/lib/date";

export default function WorkExperience() {
  const items = workExperiences.filter((experience) => experience.relevant);

  return (
    <ol className="relative ml-3 border-s border-slate-300 dark:border-slate-700">
      {items.map((experience) => (
        <Reveal as="li" key={`${experience.title}-${experience.startDate.getTime()}`} className="relative pb-10 pl-8 last:pb-0">
          <span className="absolute top-1 -left-[9px] h-4 w-4 rounded-full border-2 border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900" />

          <div className="flex flex-wrap items-start gap-3">
            <CompanyLogo name={experience.title} logo={experience.logo} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Heading as="h3" size="sm">{experience.title}</Heading>
                <Text size="sm" tone="subtle" className="shrink-0">
                  {formatDateRange(experience.startDate, experience.endDate)}
                </Text>
              </div>
              <Text size="sm" tone="subtle">{experience.role} • {experience.location}</Text>
            </div>
          </div>

          <TagList tags={experience.technologies} className="mt-4" />

          <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-base leading-relaxed text-slate-700 marker:text-slate-400 dark:text-slate-300">
            {experience.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </Reveal>
      ))}
    </ol>
  );
}
