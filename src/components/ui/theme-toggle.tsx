"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

import Button from "@/components/ui/button";

// The resolved theme is only known on the client; render a placeholder during SSR.
const subscribeNoop = () => () => {};

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false);

  if (!mounted) {
    return (
      <Button variant="secondary" size="sm" className="w-20" aria-hidden>
        Theme
      </Button>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light" : "Switch to dark"}
      className="w-20"
    >
      {isDark ? "Light" : "Dark"}
    </Button>
  );
}