import {
  BrainCircuit,
  Code2,
  Database,
  Server,
  Terminal,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { skills, type SkillIcon } from "@/data/portfolio";
import { Section, SectionHeading } from "@/components/section";

const icons: Record<SkillIcon, LucideIcon> = {
  ai: BrainCircuit,
  frontend: Code2,
  backend: Server,
  language: Terminal,
  database: Database,
  tool: Wrench,
};

export function Skills() {
  return (
    <Section id="skills" className="border-y border-border/70 bg-surface/40">
      <SectionHeading id="skills" eyebrow="02 — Skills" title="Tools I work with" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => {
          const Icon = icons[group.icon] ?? Wrench;
          return (
            <div
              key={group.title}
              className="card-hover rounded-2xl border border-border bg-background p-5"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-primary">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-sm font-semibold">{group.title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
