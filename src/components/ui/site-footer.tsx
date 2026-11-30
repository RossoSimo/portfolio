import Link from "next/link";
import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa6";

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-6">
        <p className="text-sm font-semibold tracking-[0.16em] text-slate-900 uppercase dark:text-slate-100">
          © {new Date().getFullYear()} Simone Rosso
        </p>

        <div className="flex items-center gap-2">
          <Link
            href="https://github.com/RossoSimo"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-slate-50 text-slate-700 transition hover:border-slate-500 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-slate-100"
          >
            <FaGithub className="h-4 w-4" />
          </Link>
          <Link
            href="https://www.linkedin.com/in/rossosimone/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-slate-50 text-slate-700 transition hover:border-slate-500 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-slate-100"
          >
            <FaLinkedinIn className="h-4 w-4" />
          </Link>
          <Link
            href="mailto:simoner.dev@gmail.com"
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-slate-50 text-slate-700 transition hover:border-slate-500 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-slate-100"
          >
            <FaEnvelope className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}