import { CheckCircle2 } from "lucide-react";
import { about } from "@/data/portfolio";
import { Section, SectionHeading } from "@/components/section";

export function About() {
  return (
    <Section id="about">
      <SectionHeading id="about" eyebrow="01 — About" title={about.heading} />

      <div className="grid gap-10 md:grid-cols-[1.6fr_1fr] md:gap-14">
        <div className="space-y-4 text-[15px] leading-relaxed text-muted sm:text-base">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <div className="!mt-8">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground">
              What I&apos;m working towards
            </h3>
            <ul className="space-y-2.5">
              {about.goals.map((goal) => (
                <li key={goal} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-border bg-surface p-6">
          <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Quick facts
          </h3>
          <dl className="space-y-4">
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs uppercase tracking-wide text-muted/80">{fact.label}</dt>
                <dd className="mt-0.5 text-sm text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </Section>
  );
}
