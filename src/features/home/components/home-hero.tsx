import Link from "next/link";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

import { Stagger, StaggerItem } from "@/components/animations/stagger";
import { PagePanel, Section } from "@/components/ui/layout";
import { Heading, Text } from "@/components/ui/typography";

const HERO_LINKS = [
    { href: "https://github.com/RossoSimo", label: "GitHub", icon: FaGithub },
    { href: "https://www.linkedin.com/in/rossosimone/", label: "LinkedIn", icon: FaLinkedinIn },
];

export default function HomeHero() {
    return (
        <Section>
            <PagePanel className="px-6 py-16 text-center sm:px-10 sm:py-20">
                <Stagger className="mx-auto flex max-w-3xl flex-col items-center gap-6">
                    <StaggerItem>
                        <Heading as="h1" size="display">
                            Simone Rosso
                        </Heading>
                    </StaggerItem>

                    <StaggerItem>
                        <Text size="lg" className="max-w-2xl">
                            Computer Engineering student @ University of Padua · SWE @ Easycatasto
                        </Text>
                    </StaggerItem>

                    <StaggerItem>
                        <ul className="flex flex-wrap items-center justify-center gap-5">
                            {HERO_LINKS.map(({ href, label, icon: Icon }) => (
                                <li key={label}>
                                    <Link
                                        href={href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 underline-offset-4 transition hover:text-slate-900 hover:underline dark:text-slate-300 dark:hover:text-white"
                                    >
                                        <Icon aria-hidden className="h-4 w-4" /> {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </StaggerItem>
                </Stagger>
            </PagePanel>
        </Section>
    );
}
