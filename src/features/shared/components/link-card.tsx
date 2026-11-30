import Link from "next/link";
import type { ReactNode } from "react";

import { Heading, Text } from "@/components/ui/typography";

interface LinkCardProps {
  href: string;
  title: string;
  summary: string;
  meta?: string;
  children?: ReactNode;
}

export default function LinkCard({ href, title, summary, meta, children }: LinkCardProps) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col gap-3 rounded-xl border border-slate-200 bg-white/85 p-5 transition duration-200 ease-out hover:-translate-y-0.5 hover:border-slate-400 hover:shadow-lg hover:shadow-slate-900/5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-800/35 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-slate-600 dark:focus-visible:ring-slate-100/40"
    >
      {meta && <Text size="sm" tone="subtle">{meta}</Text>}
      <Heading as="h3" size="sm" className="group-hover:underline group-hover:underline-offset-4">
        {title}
      </Heading>
      <Text size="sm" className="flex-1">{summary}</Text>
      {children}
    </Link>
  );
}
