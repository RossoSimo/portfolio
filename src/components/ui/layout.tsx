import type { HTMLAttributes } from "react";

import { cn } from "@/lib/cn";

export interface SectionProps extends HTMLAttributes<HTMLElement> {}

export function Section({ className, ...props }: SectionProps) {
  return <section className={cn("w-full", className)} {...props} />;
}

export interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {}

export function Surface({ className, ...props }: SurfaceProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-slate-200 bg-white/85 dark:border-slate-800 dark:bg-slate-900/70",
        className,
      )}
      {...props}
    />
  );
}

export interface PagePanelProps extends HTMLAttributes<HTMLDivElement> {}

export function PagePanel({ className, ...props }: PagePanelProps) {
  return (
    <div
      className={cn(
        " bg-white dark:bg-[#0b0f17]",
        className,
      )}
      {...props}
    />
  );
}