import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import ThemeToggle from "@/components/ui/theme-toggle";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/90 backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-950/90">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <Link href="/" className="text-sm font-semibold tracking-[0.2em] text-slate-900 uppercase dark:text-slate-100">
          Simone Rosso
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
          <Link href="mailto:simoner.dev@gmail.com" className={buttonStyles({ size: "sm" })}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}