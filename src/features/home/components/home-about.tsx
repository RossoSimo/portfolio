import { Section } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";
import SectionHeader from "@/features/shared/components/section-header";

export default function HomeAbout() {
    return (
        <Section className="flex flex-col gap-4">
            <SectionHeader title="About" />
            <Text>
                I&apos;m a full-stack developer who likes owning a product end to end, from the database schema to the
                cloud infrastructure it runs on. At Easycatasto I build the platform that helps real-estate agents get
                cadastral data in seconds instead of hours, while studying Computer Engineering in Padua.
            </Text>
        </Section>
    );
}
