import { Award, Briefcase, GraduationCap } from "lucide-react";
import { certifications, education, experience } from "@/data/portfolio";
import { Section, SectionHeading } from "@/components/section";

export function Experience() {
  return (
    <Section id="experience" className="border-y border-border/70 bg-surface/40">
      <SectionHeading id="experience" eyebrow="04 — Experience" title="Where I've worked & studied" />

      <div className="grid gap-12 md:grid-cols-2 md:gap-10">
        <div>
          <h3 className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide">
            <Briefcase className="h-4 w-4 text-primary" aria-hidden="true" />
            Experience
          </h3>

          <ol className="relative space-y-8 border-l border-border pl-6">
            {experience.map((item) => (
              <li key={`${item.role}-${item.company}`} className="relative">
                <span
                  className="absolute -left-[1.72rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-primary"
                  aria-hidden="true"
                />
                <p className="font-mono text-xs text-muted">{item.period}</p>
                <h4 className="mt-1 text-base font-semibold">{item.role}</h4>
                <p className="text-sm text-primary">
                  {item.company}
                  {item.location ? ` · ${item.location}` : ""}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-muted">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                {item.tech && (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {item.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-10">
          <div>
            <h3 className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide">
              <GraduationCap className="h-4 w-4 text-primary" aria-hidden="true" />
              Education
            </h3>

            <div className="space-y-4">
              {education.map((item) => (
                <div
                  key={item.degree}
                  className="rounded-xl border border-border bg-background p-5"
                >
                  <p className="font-mono text-xs text-muted">{item.period}</p>
                  <h4 className="mt-1 text-base font-semibold">{item.degree}</h4>
                  <p className="text-sm text-primary">{item.school}</p>
                  {item.description && (
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {certifications.length > 0 && (
            <div>
              <h3 className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide">
                <Award className="h-4 w-4 text-primary" aria-hidden="true" />
                Certifications
              </h3>

              <ul className="space-y-3">
                {certifications.map((cert) => (
                  <li
                    key={cert.name}
                    className="flex items-baseline justify-between gap-4 border-b border-border pb-3 text-sm last:border-0"
                  >
                    <span>
                      <span className="text-foreground">{cert.name}</span>
                      <span className="block text-xs text-muted">{cert.issuer}</span>
                    </span>
                    <span className="font-mono text-xs text-muted">{cert.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
