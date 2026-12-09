"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { projectCategories, type ProjectCategory } from "@/data/portfolio";
import { cn, pad } from "@/lib/utils";

type Filter = "all" | ProjectCategory;

/** Serializable project summary plus server-rendered panel and card. */
export type ShowcaseItem = {
  id: string;
  number: number;
  title: string;
  name: string;
  framework: string;
  category: ProjectCategory;
  panel: ReactNode;
  card: ReactNode;
};

const categoryLabel: Record<ProjectCategory, string> = {
  professional: "Professional",
  api: "Web API",
  web: "Web App",
};

const ease = [0.22, 1, 0.36, 1] as const;

/** Marks which edge the pointer crossed so the hover band slides from that side. */
function trackEdge(event: MouseEvent<HTMLButtonElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.dataset.edge = event.clientY - rect.top < rect.height / 2 ? "top" : "bottom";
}

export function ProjectsShowcase({ items }: { items: ShowcaseItem[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeId, setActiveId] = useState(items[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const visible = useMemo(
    () => (filter === "all" ? items : items.filter((item) => item.category === filter)),
    [filter, items],
  );
  const active = visible.find((item) => item.id === activeId) ?? visible[0];

  const counts = useMemo(() => {
    const result: Record<Filter, number> = { all: items.length, professional: 0, api: 0, web: 0 };
    for (const item of items) result[item.category] += 1;
    return result;
  }, [items]);

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowUp: index - 1,
      Home: 0,
      End: visible.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = visible[(keys[event.key] + visible.length) % visible.length];
    setActiveId(next.id);
    tabRefs.current[next.id]?.focus();
  };

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap justify-center gap-2 sm:mb-12">
        {projectCategories.map((category) => {
          const selected = filter === category.id;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(category.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300",
                selected
                  ? "border-primary-strong bg-primary-strong text-white shadow-lg shadow-primary/30"
                  : "border-border bg-card/40 text-muted-foreground hover:border-primary/50 hover:text-foreground",
              )}
            >
              {category.label}
              <span
                className={cn(
                  "rounded-full px-1.5 py-px font-mono text-[0.65rem]",
                  selected ? "bg-white/20 text-white" : "bg-muted text-muted-foreground",
                )}
              >
                {counts[category.id]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Desktop: numbered list + detail panel */}
      <div className="hidden items-start gap-10 lg:grid lg:grid-cols-[1fr_1.08fr]">
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label="Projects"
          className="sticky top-28 border-t border-border"
        >
          {visible.map((item, index) => {
            const selected = item.id === active.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[item.id] = el;
                }}
                id={`project-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="project-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(item.id)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                onMouseEnter={trackEdge}
                onMouseLeave={trackEdge}
                className={cn(
                  "project-row relative flex w-full items-center gap-5 overflow-hidden border-b border-border px-5 py-5 text-left transition-colors duration-300 focus-visible:outline-offset-[-2px]",
                  selected ? "bg-primary/[0.07]" : "hover:bg-foreground/[0.03]",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-y-3 left-0 w-[3px] rounded-full bg-primary transition-opacity duration-300",
                    selected ? "opacity-100" : "opacity-0",
                  )}
                />
                <span className={cn("font-mono text-xs", selected ? "text-primary-soft" : "text-muted-foreground")}>
                  {pad(item.number)}
                </span>
                <span className="flex-1">
                  <span
                    className={cn(
                      "block text-[1.05rem] leading-snug font-semibold",
                      selected ? "text-foreground" : "text-foreground/85",
                    )}
                  >
                    {item.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{item.framework}</span>
                </span>
                <span className="shrink-0 rounded-full border border-border px-2.5 py-0.5 font-mono text-[0.62rem] tracking-wider text-muted-foreground uppercase">
                  {categoryLabel[item.category]}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className={cn(
                    "size-4 shrink-0 transition-all duration-300",
                    selected ? "rotate-45 text-primary-soft" : "text-muted-foreground/60",
                  )}
                />

                <span
                  aria-hidden="true"
                  className="project-band absolute inset-0 flex items-center overflow-hidden bg-primary-strong text-white"
                >
                  <span className="flex w-max animate-marquee [--marquee-duration:16s]">
                    {[0, 1].map((copy) => (
                      <span key={copy} className="flex shrink-0 items-center gap-6 pr-6">
                        {[0, 1, 2].map((n) => (
                          <span key={n} className="flex items-center gap-6">
                            <span className="text-sm font-black tracking-[0.18em] uppercase">{item.name}</span>
                            <span className="text-xs">✦</span>
                            <span className="font-mono text-xs tracking-wider text-white/80 uppercase">
                              {item.framework}
                            </span>
                            <span className="text-xs">✦</span>
                          </span>
                        ))}
                      </span>
                    ))}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="project-panel"
          role="tabpanel"
          aria-labelledby={`project-tab-${active.id}`}
          tabIndex={0}
          className="rounded-3xl"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease }}
            >
              {active.panel}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile & tablet: stacked cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease }}
            >
              {item.card}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
