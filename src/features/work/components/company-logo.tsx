import Image, { type StaticImageData } from "next/image";

interface CompanyLogoProps {
  name: string;
  logo?: StaticImageData;
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");
}

export default function CompanyLogo({ name, logo }: CompanyLogoProps) {
  if (logo) {
    return (
      <Image
        src={logo}
        alt={`${name} logo`}
        className="h-9 w-9 rounded-md bg-white object-contain p-1 dark:bg-slate-900"
      />
    );
  }

  return (
    <span
      aria-hidden
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
    >
      {getInitials(name)}
    </span>
  );
}
