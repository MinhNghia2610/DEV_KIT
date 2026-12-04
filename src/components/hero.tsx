import Image from "next/image";
import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";
import { SocialLinks } from "@/components/social-links";

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden pb-20 pt-32 sm:pb-24 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid w-full max-w-5xl items-center gap-12 px-5 sm:px-8 md:grid-cols-[1fr_auto]">
        <div className="animate-fade-up">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            {profile.status}
          </p>

          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I&apos;m {profile.name.split(" ")[0]}.
            <br />
            <span className="text-gradient">{profile.role}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.tagline}
          </p>

          <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-muted">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {profile.location}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              View projects
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
              >
                Download CV
                <Download className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>

          <SocialLinks links={profile.socials} className="mt-8" />
        </div>

        <div className="relative mx-auto hidden md:block">
          <div
            className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/30 via-primary-hover/10 to-transparent blur-2xl"
            aria-hidden="true"
          />
          <div className="relative h-64 w-64 overflow-hidden rounded-[1.75rem] border border-border bg-card lg:h-72 lg:w-72">
            <Image
              src={profile.avatar}
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 288px, 256px"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 rounded-xl border border-border bg-background/90 px-4 py-3 font-mono text-xs leading-relaxed shadow-lg backdrop-blur">
            <span className="text-primary">const</span> role ={" "}
            <span className="text-primary-hover">&quot;{profile.role}&quot;</span>;
          </div>
          <a
            href="#about"
            className="absolute -right-4 top-8 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/90 text-muted backdrop-blur transition-colors hover:text-primary"
            aria-label="Scroll to about section"
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
