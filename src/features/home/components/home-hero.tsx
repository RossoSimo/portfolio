import Link from "next/link";

import { PagePanel, Section } from "@/components/ui/layout";
import { Heading, Text } from "@/components/ui/typography";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

export default function HomeHero() {
    return (
        <Section>
            <PagePanel className="px-6 py-16 text-center sm:px-10 sm:py-20">
                <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
                    <Heading as="h1" size="display">
                        Simone Rosso
                    </Heading>

                    <Text size="lg" className="max-w-2xl">
                        Computer Engineer student.
                    </Text>

                    <div className="flex flex-wrap items-center justify-center gap-3">
                        <Link
                            href="https://github.com/RossoSimo"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub"
                            className="inline-flex items-center gap-1 justify-center transition"
                        >
                            <FaGithub className="h-4 w-4" /> Github
                        </Link>
                        <Link
                            href="https://www.linkedin.com/in/rossosimone/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LinkedIn"
                            className="inline-flex items-center gap-1 justify-center transition"
                        >
                            <FaLinkedinIn className="h-4 w-4" /> LinkedIn
                        </Link>
                    </div>
                </div>
            </PagePanel>
        </Section>
    );
}