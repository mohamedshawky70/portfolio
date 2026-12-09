"use client";

import { Download, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { navItems, profile, type SectionId } from "@/data/portfolio";
import { cn, pad } from "@/lib/utils";
import { SocialLinks } from "@/components/ui/social-links";

type MobileMenuProps = {
  open: boolean;
  active: SectionId;
  onClose: () => void;
};

const ease = [0.22, 1, 0.36, 1] as const;

/** Full-height slide-in navigation for small screens, with staggered links. */
export function MobileMenu({ open, active, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on Escape and keep keyboard focus inside the dialog while it is open.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    const timer = window.setTimeout(() => focusables()[0]?.focus(), 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          className="fixed inset-0 z-[60] lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25, delay: 0.1 } }}
        >
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-background/70 backdrop-blur-md"
          />
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            data-lenis-prevent
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto overscroll-contain border-l border-border bg-card px-6 pt-5 pb-8 shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0, transition: { duration: 0.5, ease } }}
            exit={{ x: "100%", transition: { duration: 0.4, ease } }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs tracking-[0.3em] text-muted-foreground uppercase">Menu</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="grid size-10 place-items-center rounded-full border border-border text-foreground transition-colors hover:border-primary/60"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <ul className="mt-10 space-y-1">
              {navItems.map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: 0.12 + index * 0.06, duration: 0.5, ease } }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={onClose}
                    aria-current={active === item.id ? "location" : undefined}
                    className={cn(
                      "group flex items-baseline gap-4 rounded-xl px-2 py-2.5 text-3xl font-black tracking-tight transition-colors",
                      active === item.id ? "text-primary" : "text-foreground hover:text-primary",
                    )}
                  >
                    <span className="font-mono text-xs font-medium text-muted-foreground">{pad(index + 1)}</span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div
              className="mt-auto space-y-6 pt-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.5, duration: 0.5, ease } }}
            >
              <a
                href={profile.resume}
                download
                className="flex items-center justify-center gap-2 rounded-full bg-primary-strong px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary"
              >
                Download CV
                <Download className="size-4" aria-hidden="true" />
              </a>
              <SocialLinks className="justify-center" />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
