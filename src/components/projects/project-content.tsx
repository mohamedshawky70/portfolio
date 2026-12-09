import { ArrowUpRight, Check, Lock } from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import { TechChip, TechIcon } from "@/components/ui/tech";
import { pad } from "@/lib/utils";
import { ProjectStatus, ProjectVisual } from "./project-visual";

export const projectNumber = (project: Project) => projects.findIndex((p) => p.id === project.id) + 1;

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-strong hover:text-white"
        >
          Live Demo
          <ArrowUpRight
            className="size-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            aria-hidden="true"
          />
          <span className="sr-only">(opens {project.name} in a new tab)</span>
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/10"
        >
          <TechIcon name="GitHub" className="size-4" />
          Source Code
          <span className="sr-only">(GitHub repository for {project.name}, opens in a new tab)</span>
        </a>
      )}
      {project.private && (
        <span
          aria-disabled="true"
          className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-border px-5 py-2.5 text-sm font-semibold text-muted-foreground"
        >
          <Lock className="size-4" aria-hidden="true" />
          Private Code
        </span>
      )}
    </div>
  );
}

function StackList({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
      {project.stack.map((tech) => (
        <li key={tech}>
          <TechChip name={tech} size="sm" />
        </li>
      ))}
    </ul>
  );
}

/** Large detail panel shown next to the project list on desktop. */
export function ProjectDetail({ project }: { project: Project }) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-border bg-card/70 shadow-2xl shadow-black/25 backdrop-blur">
      <ProjectVisual
        project={project}
        sizes="(min-width: 1152px) 560px, 50vw"
        priority={project.id === projects[0].id}
      />
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[0.68rem] tracking-wider text-muted-foreground uppercase">
            {project.framework}
          </span>
          <ProjectStatus project={project} />
        </div>
        <h3 className="mt-4 text-2xl leading-snug font-bold">{project.title}</h3>
        <p className="mt-1 text-sm font-medium text-primary-soft">{project.context}</p>
        <p className="mt-4 leading-relaxed text-muted-foreground">{project.description}</p>
        <ul className="mt-4 space-y-2">
          {project.highlights.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
              <Check className="mt-0.5 size-4 shrink-0 text-primary-soft" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <StackList project={project} />
        </div>
        <div className="mt-7">
          <ProjectLinks project={project} />
        </div>
      </div>
    </div>
  );
}

/** Compact card used on mobile and tablet. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card/70 backdrop-blur">
      <ProjectVisual project={project} sizes="(min-width: 768px) 50vw, 100vw" />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-primary-soft">{pad(projectNumber(project))}</span>
          <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[0.65rem] tracking-wider text-muted-foreground uppercase">
            {project.framework}
          </span>
          <ProjectStatus project={project} />
        </div>
        <h3 className="mt-4 text-xl leading-snug font-bold">{project.title}</h3>
        <p className="mt-1 text-sm font-medium text-primary-soft">{project.context}</p>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="mt-5">
          <StackList project={project} />
        </div>
        <div className="mt-auto pt-6">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
