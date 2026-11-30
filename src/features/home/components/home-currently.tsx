import { Section, Surface } from "@/components/ui/layout";
import { Heading, Text } from "@/components/ui/typography";
import SectionHeader from "@/features/shared/components/section-header";
import TagList from "@/features/shared/components/tag-list";
import CompanyLogo from "@/features/work/components/company-logo";
import { currentExperience } from "@/features/work/data/work";
import { formatDateRange } from "@/lib/date";

export default function HomeCurrently() {
    if (!currentExperience) {
        return null;
    }

    return (
        <Section className="flex flex-col gap-4">
            <SectionHeader title="Currently" href="/work" linkLabel="All experience" />
            <Surface className="flex flex-col gap-4 p-5">
                <div className="flex items-start gap-3">
                    <CompanyLogo name={currentExperience.title} logo={currentExperience.logo} />
                    <div className="min-w-0 flex-1">
                        <Heading as="h3" size="sm">
                            {currentExperience.role} · {currentExperience.title}
                        </Heading>
                        <Text size="sm" tone="subtle">
                            {formatDateRange(currentExperience.startDate, currentExperience.endDate)} • {currentExperience.location}
                        </Text>
                    </div>
                </div>
                <Text size="sm">{currentExperience.highlights[0]}</Text>
                <TagList tags={currentExperience.technologies} />
            </Surface>
        </Section>
    );
}
