import type { ElementType, HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

const headingSizeStyles = {
  display: "text-4xl sm:text-5xl lg:text-6xl",
  xl: "text-3xl sm:text-4xl",
  lg: "text-2xl sm:text-3xl",
  md: "text-xl sm:text-2xl",
  sm: "text-lg sm:text-xl",
} as const;

type HeadingSize = keyof typeof headingSizeStyles;

interface HeadingProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  size?: HeadingSize;
}

export function Heading({
  as: Component = "h2",
  children,
  className,
  size = "lg",
}: HeadingProps) {
  return (
    <Component
      className={cn(
        "font-semibold leading-tight text-slate-900 dark:text-slate-100",
        headingSizeStyles[size],
        className,
      )}
    >
      {children}
    </Component>
  );
}

const textSizeStyles = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
} as const;

const textToneStyles = {
  muted: "text-slate-700 dark:text-slate-300",
  subtle: "text-slate-500 dark:text-slate-400",
  strong: "text-slate-900 dark:text-slate-100",
} as const;

type TextSize = keyof typeof textSizeStyles;
type TextTone = keyof typeof textToneStyles;

export interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  size?: TextSize;
  tone?: TextTone;
}

export function Text({
  className,
  size = "md",
  tone = "muted",
  ...props
}: TextProps) {
  return (
    <p
      className={cn(
        "leading-relaxed",
        textSizeStyles[size],
        textToneStyles[tone],
        className,
      )}
      {...props}
    />
  );
}

export interface EyebrowProps extends HTMLAttributes<HTMLParagraphElement> {}

export function Eyebrow({ className, ...props }: EyebrowProps) {
  return (
    <p
      className={cn(
        "w-fit rounded-full border border-slate-300 bg-white/70 px-3 py-1 text-xs font-semibold tracking-[0.22em] text-slate-700 uppercase dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300",
        className,
      )}
      {...props}
    />
  );
}