import Image from "next/image";

import { Heading, Text } from "@/components/ui/typography";
import { workExperiences } from "@/features/work/data/work";

const monthYearFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
});

function formatDateRange(startDate: Date, endDate: Date | null) {
  const start = monthYearFormatter.format(startDate);
  const end = endDate ? monthYearFormatter.format(endDate) : "Present";
  return `${start} - ${end}`;
}

export default function WorkExperience() {
  const items = workExperiences.filter((experience) => experience.relevant);

  return (
    <div className="flex flex-col gap-5">
      <ol className="relative ml-3 border-s border-slate-300 dark:border-slate-700">
        {items.map((experience) => (
          <li key={`${experience.title}-${experience.startDate.getTime()}`} className="relative pb-10 pl-8 last:pb-0">
            <span className="absolute top-1 -left-[9px] h-4 w-4 rounded-full border-2 border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900" />

            <div className="flex flex-wrap items-start gap-3">
              <Image
                src={experience.logo}
                alt={`${experience.title} logo`}
                className="h-9 w-9 rounded-md bg-white object-contain p-1 dark:bg-slate-900"
              />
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

            <div className="mt-4 flex flex-wrap gap-2">
              {experience.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
            
            <Text className="mt-2">{experience.description}</Text>

          </li>
        ))}
      </ol>
    </div>
  );
}