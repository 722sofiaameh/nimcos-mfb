"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const isDark = root.dataset.theme === "dark";
    const next = isDark ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("nimcos-theme", next);
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark mode"
      className="grid size-10 place-items-center rounded-full bg-surface text-text transition-colors hover:bg-line"
    >
      <Sun className="hidden size-[1.125rem] dark:block" strokeWidth={1.75} aria-hidden />
      <Moon className="block size-[1.125rem] dark:hidden" strokeWidth={1.75} aria-hidden />
    </button>
  );
}
