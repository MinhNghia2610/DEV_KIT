import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SectionHeadingLevel = "h1" | "h2" | "h3";
export type SectionHeadingAlign = "left" | "center";

const titleSizes: Record<SectionHeadingLevel, string> = {
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
};

export interface SectionHeadingProps {
  /** Heading text. */
  title: string;
  /** Small mono label above the title, e.g. "02 — Skills". */
  eyebrow?: string;
  /** Optional supporting paragraph under the title. */
  description?: ReactNode;
  /** Applied to the heading so a parent can link via aria-labelledby. */
  id?: string;
  /** Heading tag. Use `h2` for sections and `h1` for the page title. */
  level?: SectionHeadingLevel;
  align?: SectionHeadingAlign;
  className?: string;
}

/** Consistent eyebrow + title + description block used at the top of each section. */
export function SectionHeading({
  title,
  eyebrow,
  description,
  id,
  level: Heading = "h2",
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10 sm:mb-12",
        align === "center" && "text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="mb-2 font-mono text-caption uppercase tracking-[0.2em] text-primary">
          {eyebrow}
        </p>
      ) : null}

      <Heading id={id} className={cn("text-balance", titleSizes[Heading])}>
        {title}
      </Heading>

      {description ? (
        <p
          className={cn(
            "mt-3 max-w-2xl text-lead text-muted",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
