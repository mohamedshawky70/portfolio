"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

/** Switches between the dark (default) and light themes and remembers the choice. */
export function ThemeToggle({ className }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    const apply = () => {
      root.classList.toggle("dark", next === "dark");
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* storage unavailable (private mode) — theme still switches for this visit */
      }
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && "startViewTransition" in document) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      className={cn(
        "group grid size-10 place-items-center rounded-full border border-border bg-card/50 text-foreground/80 transition-all duration-300 hover:border-primary/60 hover:text-foreground",
        className,
      )}
    >
      <Sun
        className="hidden size-[1.1rem] transition-transform duration-500 group-hover:rotate-90 dark:block"
        aria-hidden="true"
      />
      <Moon
        className="block size-[1.1rem] transition-transform duration-500 group-hover:-rotate-12 dark:hidden"
        aria-hidden="true"
      />
    </button>
  );
}
