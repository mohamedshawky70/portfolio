import { Gauge, Layers, Plug, ShieldCheck, type LucideIcon } from "lucide-react";
import { about } from "@/data/portfolio";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { AboutPortrait } from "./about-portrait";

const highlightIcons: Record<(typeof about.highlights)[number]["icon"], LucideIcon> = {
  integrations: Plug,
  architecture: Layers,
  security: ShieldCheck,
  performance: Gauge,
};

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-x-clip py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="about-title"
          eyebrow="Who I am"
          title="About Me"
          subtitle="Backend development focused on APIs, integrations and clean, secure architecture."
        />

        <div className="grid grid-cols-1 items-center gap-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="pt-6 lg:pt-0">
            <AboutPortrait />
          </Reveal>

          <div>
            <Reveal className="space-y-5 text-[1.05rem] leading-relaxed text-muted-foreground">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-8 grid grid-cols-1 gap-x-6 gap-y-4 rounded-2xl border border-border bg-card/50 p-5 backdrop-blur sm:grid-cols-2">
                {about.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[0.68rem] font-semibold tracking-[0.22em] text-muted-foreground uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-foreground">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {about.highlights.map((item, index) => {
            const Icon = highlightIcons[item.icon];
            return (
              <Reveal as="li" key={item.title} delay={index * 0.08}>
                <article className="group h-full rounded-2xl border border-border bg-card/60 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10">
                  <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary-soft ring-1 ring-primary/20 transition-colors duration-300 ring-inset group-hover:bg-primary-strong group-hover:text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </article>
              </Reveal>
            );
          })}
        </ul>

        <Reveal delay={0.15} className="mt-4">
          <ul className="grid grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card/50 backdrop-blur">
            {about.stats.map((stat) => (
              <li key={stat.label} className="px-3 py-5 text-center sm:px-5">
                <p className="text-xl font-black text-primary sm:text-2xl">{stat.value}</p>
                <p className="mt-1 text-[0.72rem] leading-snug text-muted-foreground sm:text-xs">{stat.label}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
