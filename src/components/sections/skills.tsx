import {
  Activity,
  CodeXml,
  Database,
  Layers,
  Plug,
  Server,
  ShieldCheck,
  Sparkles,
  Webhook,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { marqueeRows, skillGroups } from "@/data/portfolio";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechChip, TechIcon } from "@/components/ui/tech";
import { cn } from "@/lib/utils";

/** Icon per skill group; indexing by `SkillGroup["icon"]` fails to compile if a group has no icon. */
const groupIcons = {
  languages: CodeXml,
  backend: Server,
  api: Webhook,
  data: Database,
  architecture: Layers,
  security: ShieldCheck,
  integrations: Plug,
  observability: Activity,
  tools: Wrench,
  ai: Sparkles,
} satisfies Record<string, LucideIcon>;

const rowDurations = ["55s", "62s", "50s"];

/** Tilted, infinitely scrolling rows of technology logos (decorative). */
function TechMarquee() {
  return (
    <div aria-hidden="true" className="relative overflow-hidden mask-fade-x py-8 [perspective:1200px]">
      <div className="flex [transform:rotateX(22deg)_rotateZ(-5deg)_scale(1.08)] flex-col gap-5 [transform-style:preserve-3d]">
        {marqueeRows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={cn(
              "flex w-max gap-4 hover:[animation-play-state:paused] sm:gap-5",
              rowIndex % 2 === 0 ? "animate-marquee" : "animate-marquee-reverse",
            )}
            style={{ ["--marquee-duration" as string]: rowDurations[rowIndex] }}
          >
            {[0, 1].map((copy) =>
              row.map((item) => (
                <div key={`${copy}-${item.label}`} className="flex w-24 shrink-0 flex-col items-center gap-2 sm:w-28">
                  <span className="grid size-14 place-items-center rounded-2xl border border-border bg-card shadow-lg shadow-black/20 transition-transform duration-300 hover:-translate-y-1 sm:size-16">
                    <TechIcon name={item.tech} className="size-7 sm:size-8" />
                  </span>
                  <span className="text-[0.72rem] font-medium whitespace-nowrap text-muted-foreground sm:text-xs">
                    {item.label}
                  </span>
                </div>
              )),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="skills-title"
          eyebrow="Toolbox"
          title="Technical Skills"
          subtitle="Technologies I work with, grouped by where they fit in a backend."
        />
      </div>

      <TechMarquee />

      <div className="container-page mt-14">
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = groupIcons[group.icon];
            return (
              <Reveal
                as="li"
                key={group.id}
                delay={(index % 3) * 0.08}
                className={cn(group.id === "ai" && "lg:col-span-3")}
              >
                <article className="group h-full rounded-2xl border border-border bg-card/60 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-primary/45 hover:shadow-xl hover:shadow-primary/10">
                  <header className="mb-5 flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary-soft ring-1 ring-primary/20 transition-colors duration-300 ring-inset group-hover:bg-primary-strong group-hover:text-white">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base leading-tight font-bold">{group.title}</h3>
                    <span className="ml-auto font-mono text-xs text-muted-foreground">{group.items.length}</span>
                  </header>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item}>
                        <TechChip name={item} size="sm" />
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
