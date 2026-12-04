import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/data/portfolio";
import { Section, SectionHeading } from "@/components/section";

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading id="projects" eyebrow="03 — Projects" title="Selected work" />

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className="card-hover group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface"
          >
            <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-card">
              {project.thumbnail ? (
                <Image
                  src={project.thumbnail}
                  alt={`${project.name} preview`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary/15 via-card to-card font-mono text-2xl text-primary">
                  {project.name}
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold tracking-tight">{project.name}</h3>
                {project.year && (
                  <span className="font-mono text-xs text-muted">{project.year}</span>
                )}
              </div>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {project.description}
              </p>

              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center gap-4 border-t border-border pt-4 text-sm">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-foreground"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    Source
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-primary transition-opacity hover:opacity-80"
                  >
                    Live demo
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
