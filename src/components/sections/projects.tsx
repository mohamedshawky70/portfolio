import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects, socials } from "@/data/portfolio";
import { ProjectCard, ProjectDetail, projectNumber } from "@/components/projects/project-content";
import { ProjectsShowcase, type ShowcaseItem } from "@/components/projects/projects-showcase";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Projects() {
  // Panels and cards render on the server; the client component only manages selection.
  const items: ShowcaseItem[] = projects.map((project) => ({
    id: project.id,
    number: projectNumber(project),
    title: project.title,
    name: project.name,
    framework: project.framework,
    category: project.category,
    panel: <ProjectDetail project={project} />,
    card: <ProjectCard project={project} />,
  }));

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="projects-title"
          eyebrow="Selected work"
          title="Featured Projects"
          subtitle="Professional work and personal builds — APIs, integrations and full web applications."
        />

        <Reveal>
          <ProjectsShowcase items={items} />
        </Reveal>

        <Reveal className="mt-12 flex justify-center">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full border border-border bg-card/50 px-5 py-2.5 text-sm font-semibold text-muted-foreground backdrop-blur transition-all duration-300 hover:border-primary/60 hover:text-foreground"
          >
            <FaGithub className="size-4" aria-hidden="true" />
            More on GitHub
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
