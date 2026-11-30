import Link from "next/link";

import { Heading } from "@/components/ui/typography";

interface SectionHeaderProps {
  title: string;
  href?: string;
  linkLabel?: string;
}

export default function SectionHeader({ title, href, linkLabel }: SectionHeaderProps) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <Heading as="h2" size="md">{title}</Heading>
      {href && linkLabel && (
        <Link
          href={href}
          className="group shrink-0 text-sm font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline dark:text-slate-400 dark:hover:text-slate-100"
        >
          {linkLabel}{" "}
          <span aria-hidden className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none">→</span>
        </Link>
      )}
    </div>
  );
}
