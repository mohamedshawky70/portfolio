"use client";

import { Download, Menu } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { navItems, profile, type SectionId } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Monogram } from "@/components/ui/monogram";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

const sectionIds: SectionId[] = ["home", ...navItems.map((item) => item.id)];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<SectionId>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButtonRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the section that crosses the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || menuOpen
            ? "border-b border-border/70 bg-background/75 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <nav aria-label="Primary" className="container-page flex h-[4.5rem] items-center justify-between gap-4">
          <a href="#home" className="group flex min-w-0 items-center gap-3 rounded-full" title="Back to top">
            <Monogram className="transition-transform duration-500 group-hover:scale-105 group-hover:rotate-[-8deg]" />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[0.95rem] font-bold text-foreground">{profile.shortName}</span>
              <span className="block truncate text-xs text-muted-foreground">{profile.role}</span>
            </span>
          </a>

          <ul className="hidden items-center gap-0.5 rounded-full border border-border glass p-1.5 shadow-sm shadow-black/5 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full bg-foreground/[0.09] ring-1 ring-foreground/10 ring-inset"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <a
              href={profile.resume}
              download
              className="hidden items-center gap-2 rounded-full bg-primary-strong px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:shadow-primary/40 sm:inline-flex"
            >
              Download CV
              <Download className="size-4" aria-hidden="true" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid size-10 place-items-center rounded-full border border-border bg-card/50 text-foreground transition-colors hover:border-primary/60 lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Rendered outside <header>: its backdrop-filter would trap a fixed overlay. */}
      <MobileMenu open={menuOpen} active={active} onClose={closeMenu} />
    </>
  );
}
