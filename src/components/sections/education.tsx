import {
  ArrowUpRight,
  BookOpen,
  CodeXml,
  GraduationCap,
  Languages,
  Network,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { certifications, education, languages, type Certification } from "@/data/portfolio";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechIcon } from "@/components/ui/tech";

const certIcons: Record<Certification["icon"], LucideIcon> = {
  course: BookOpen,
  trophy: Trophy,
  network: Network,
  code: CodeXml,
};

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="education-title"
          eyebrow="Learning"
          title="Education & Certifications"
          subtitle="Formal education, professional training and competitive programming."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-8">
          <div className="flex flex-col gap-6">
            <Reveal>
              <article className="relative overflow-hidden rounded-3xl border border-border bg-card/60 p-7 backdrop-blur sm:p-8">
                <div
                  aria-hidden="true"
                  className="absolute -top-16 -right-16 size-48 rounded-full bg-[radial-gradient(closest-side,rgb(139_92_246/0.25),transparent)]"
                />
                <span className="grid size-12 place-items-center rounded-2xl bg-primary-strong text-white shadow-lg shadow-primary/30">
                  <GraduationCap className="size-6" aria-hidden="true" />
                </span>
                <p className="mt-6 font-mono text-xs tracking-[0.22em] text-muted-foreground uppercase">
                  Bachelor&apos;s degree
                </p>
                <h3 className="mt-2 text-xl leading-snug font-bold sm:text-2xl">{education.degree}</h3>
                <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-muted-foreground">Period</dt>
                    <dd className="mt-0.5 font-semibold">{education.period}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Grade</dt>
                    <dd className="mt-0.5 font-semibold">{education.grade}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-muted-foreground">Graduation project</dt>
                    <dd className="mt-1">
                      <a
                        href={education.project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 font-semibold text-foreground transition-colors hover:text-primary-soft"
                      >
                        <TechIcon name="GitHub" className="size-4" />
                        {education.project.name}
                        <ArrowUpRight
                          className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                        <span className="sr-only">(GitHub, opens in a new tab)</span>
                      </a>
                    </dd>
                  </div>
                </dl>
              </article>
            </Reveal>

            <Reveal delay={0.1}>
              <article className="rounded-3xl border border-border bg-card/60 p-7 backdrop-blur sm:p-8">
                <header className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary-soft ring-1 ring-primary/20 ring-inset">
                    <Languages className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold">Languages</h3>
                </header>
                <ul className="mt-5 divide-y divide-border">
                  {languages.map((language) => (
                    <li key={language.name} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                      <span className="font-semibold">{language.name}</span>
                      <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                        {language.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>

          <ol className="flex flex-col gap-4">
            {certifications.map((cert, index) => {
              const Icon = certIcons[cert.icon];
              return (
                <Reveal as="li" key={cert.title} delay={index * 0.06}>
                  <article className="group flex gap-5 rounded-2xl border border-border bg-card/60 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-xl hover:shadow-primary/10">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary-soft ring-1 ring-primary/20 transition-colors duration-300 ring-inset group-hover:bg-primary-strong group-hover:text-white">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                        <h3 className="leading-snug font-bold">{cert.title}</h3>
                        <span className="shrink-0 font-mono text-xs text-muted-foreground">{cert.date}</span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-primary-soft">{cert.issuer}</p>
                      {cert.description && (
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cert.description}</p>
                      )}
                      {cert.topics && (
                        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Key topics">
                          {cert.topics.map((topic) => (
                            <li
                              key={topic}
                              className="rounded-md border border-border bg-muted/60 px-2 py-0.5 text-xs text-foreground/80"
                            >
                              {topic}
                            </li>
                          ))}
                        </ul>
                      )}
                      {cert.links && (
                        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                          {cert.links.map((link) => (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/link inline-flex items-center gap-1 text-sm font-semibold text-foreground/85 underline decoration-border underline-offset-4 transition-colors hover:text-primary-soft hover:decoration-primary"
                            >
                              {link.label}
                              <ArrowUpRight
                                className="size-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                                aria-hidden="true"
                              />
                              <span className="sr-only">(opens in a new tab)</span>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
