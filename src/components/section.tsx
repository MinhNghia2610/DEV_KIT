import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading as UiSectionHeading } from "@/components/ui/SectionHeading";

export function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`py-20 sm:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

/**
 * Thinner wrapper kept for the portfolio sections, which only pass an id,
 * eyebrow and title. The visual implementation lives in ui/SectionHeading.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
}: {
  id: string;
  eyebrow: string;
  title: string;
}) {
  return <UiSectionHeading id={`${id}-heading`} eyebrow={eyebrow} title={title} />;
}
