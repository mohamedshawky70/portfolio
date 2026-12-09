import { Briefcase, CalendarDays, Check } from "lucide-react";
import { experience } from "@/data/portfolio";
import { Reveal } from "@/components/ui/reveal";
import { RichText } from "@/components/ui/rich-text";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechChip } from "@/components/ui/tech";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="experience-title"
          eyebrow="Career"
          title="Professional Experience"
          subtitle="Where I've been designing, integrating and shipping backend systems."
        />

        <ol className="relative mx-auto max-w-4xl">
          <span
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-[0.6875rem] w-px bg-linear-to-b from-primary via-primary/30 to-transparent sm:left-[1.1875rem]"
          />
          {experience.map((job) => (
            <Reveal as="li" key={`${job.company}-${job.start}`} className="relative pb-10 pl-10 last:pb-0 sm:pl-16">
              <span aria-hidden="true" className="absolute top-7 left-0 grid size-6 place-items-center sm:left-2">
                {job.current && <span className="absolute inset-0 animate-ping-slow rounded-full bg-primary/40" />}
                <span className="relative size-3.5 rounded-full border-2 border-primary bg-background shadow-[0_0_0_5px] shadow-primary/15" />
              </span>

              <article className="group rounded-2xl border border-border bg-card/60 p-6 backdrop-blur transition-all duration-300 hover:border-primary/45 hover:shadow-xl hover:shadow-primary/10 sm:p-8">
                <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                  <div>
                    <h3 className="text-xl font-bold sm:text-2xl">{job.role}</h3>
                    <p className="mt-1 flex items-center gap-2 font-semibold text-primary-soft">
                      <Briefcase className="size-4" aria-hidden="true" />
                      {job.company}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1 font-mono text-xs text-foreground/85">
                      <CalendarDays className="size-3.5 text-muted-foreground" aria-hidden="true" />
                      <time dateTime={job.start}>{job.period.split(" – ")[0]}</time>
                      <span aria-hidden="true">–</span>
                      {job.end ? <time dateTime={job.end}>{job.period.split(" – ")[1]}</time> : <span>Present</span>}
                    </span>
                    {job.current && (
                      <span className="rounded-full bg-success/15 px-2.5 py-1 text-xs font-semibold text-success ring-1 ring-success/30 ring-inset">
                        Current
                      </span>
                    )}
                  </div>
                </header>

                <p className="mt-4 text-muted-foreground">{job.summary}</p>

                <ul className="mt-5 space-y-3">
                  {job.achievements.map((item) => (
                    <li
                      key={item.slice(0, 32)}
                      className="flex gap-3 text-[0.95rem] leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-primary/12 text-primary-soft">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      <span>
                        <RichText text={item} />
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-border/70 pt-5">
                  <p className="sr-only">Tech stack</p>
                  <ul className="flex flex-wrap gap-2">
                    {job.stack.map((tech) => (
                      <li key={tech}>
                        <TechChip name={tech} size="sm" />
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
