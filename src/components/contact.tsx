import { ArrowUpRight, Mail } from "lucide-react";
import { contact, profile } from "@/data/portfolio";
import { Section, SectionHeading } from "@/components/section";
import { SocialLinks } from "@/components/social-links";

export function Contact() {
  return (
    <Section id="contact">
      <SectionHeading id="contact" eyebrow="05 — Contact" title={contact.heading} />

      <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 sm:p-12">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative max-w-xl">
          <p className="text-base leading-relaxed text-muted">{contact.description}</p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {profile.email}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <SocialLinks links={profile.socials} className="mt-7" />
        </div>
      </div>
    </Section>
  );
}
