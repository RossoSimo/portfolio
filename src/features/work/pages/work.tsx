import { PagePanel } from "@/components/ui/layout";
import { Heading, Text } from "@/components/ui/typography";
import WorkExperience from "@/features/work/components/work-experience";

export default function WorkPage() {
	return (
		<PagePanel className="flex flex-col gap-6 px-6 py-8 sm:px-8 sm:py-10">
			<Heading as="h1" size="xl">Work</Heading>
			<Text tone="subtle">
				My work experience and career so far.
			</Text>
			<WorkExperience />
		</PagePanel>
	);
}