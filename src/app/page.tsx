/**
 * TEMPORARY design-system preview.
 *
 * This page exists to inspect the tokens and UI primitives in the browser
 * (light and dark) while the kit's sections are being built. The real portfolio
 * homepage is preserved in `src/components/portfolio-home.tsx` — swap it back in
 * when the design-system phase is done.
 */
import { ArrowUpRight, Check, Download, Layers, Mail } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const palette = [
  {
    name: "Background",
    swatch: "bg-background",
    variable: "--background",
    dark: "#080D18",
    light: "#FFFFFF",
    usage: "Page canvas",
  },
  {
    name: "Surface",
    swatch: "bg-surface",
    variable: "--surface",
    dark: "#101827",
    light: "#F8FAFC",
    usage: "Section bands, inputs",
  },
  {
    name: "Card",
    swatch: "bg-card",
    variable: "--card",
    dark: "#1E293B",
    light: "#FFFFFF",
    usage: "Raised panels, buttons",
  },
  {
    name: "Border",
    swatch: "bg-border",
    variable: "--border",
    dark: "#334155",
    light: "#E2E8F0",
    usage: "Dividers, outlines",
  },
  {
    name: "Foreground",
    swatch: "bg-foreground",
    variable: "--foreground",
    dark: "#F8FAFC",
    light: "#0F172A",
    usage: "Titles, primary text",
  },
  {
    name: "Secondary",
    swatch: "bg-secondary",
    variable: "--secondary",
    dark: "#CBD5E1",
    light: "#334155",
    usage: "Body copy",
  },
  {
    name: "Muted",
    swatch: "bg-muted",
    variable: "--muted",
    dark: "#94A3B8",
    light: "#64748B",
    usage: "Captions, metadata",
  },
  {
    name: "Primary",
    swatch: "bg-primary",
    variable: "--primary",
    dark: "#3B82F6",
    light: "#2563EB",
    usage: "Brand, calls to action",
  },
  {
    name: "Primary hover",
    swatch: "bg-primary-hover",
    variable: "--primary-hover",
    dark: "#2563EB",
    light: "#1D4ED8",
    usage: "Hover and active states",
  },
];

const typeScale = [
  {
    name: "Display",
    className: "text-display",
    meta: "text-display · clamp(2.5rem → 4.25rem)",
    sample: "Build with intention",
  },
  {
    name: "Heading 1",
    className: "text-h1",
    meta: "text-h1 · clamp(2rem → 3rem)",
    sample: "AI Engineer & Full-Stack Developer",
  },
  {
    name: "Heading 2",
    className: "text-h2",
    meta: "text-h2 · clamp(1.5rem → 2.125rem)",
    sample: "Selected work",
  },
  {
    name: "Heading 3",
    className: "text-h3",
    meta: "text-h3 · 1.25rem",
    sample: "Retrieval-augmented generation",
  },
  {
    name: "Lead",
    className: "text-lead",
    meta: "text-lead · clamp(1.0625rem → 1.25rem)",
    sample: "A slightly larger paragraph for section intros and summaries.",
  },
  {
    name: "Body",
    className: "text-body",
    meta: "text-body · 1rem / 1.7",
    sample: "Default reading size for paragraphs, card copy and list items.",
  },
  {
    name: "Caption",
    className: "text-caption",
    meta: "text-caption · 0.75rem",
    sample: "02 — SKILLS / LABELS AND METADATA",
  },
];

const spacingScale = [
  { token: "1", className: "w-1", px: "4px" },
  { token: "2", className: "w-2", px: "8px" },
  { token: "3", className: "w-3", px: "12px" },
  { token: "4", className: "w-4", px: "16px" },
  { token: "6", className: "w-6", px: "24px" },
  { token: "8", className: "w-8", px: "32px" },
  { token: "12", className: "w-12", px: "48px" },
  { token: "16", className: "w-16", px: "64px" },
  { token: "24", className: "w-24", px: "96px" },
];

const radii = [
  { label: "rounded-lg", className: "rounded-lg" },
  { label: "rounded-xl", className: "rounded-xl" },
  { label: "rounded-2xl", className: "rounded-2xl" },
  { label: "rounded-3xl", className: "rounded-3xl" },
  { label: "rounded-full", className: "rounded-full" },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function DesignSystemPage() {
  return (
    <main id="main" className="pb-24 pt-28 sm:pt-32">
      <Container>
        <header className="border-b border-border pb-10">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-caption uppercase tracking-[0.16em] text-primary">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Temporary preview
          </p>
          <h1 className="text-balance text-display">Devfolio Kit design system</h1>
          <p className="mt-4 max-w-2xl text-lead text-muted">
            Semantic tokens, typography and the shared UI primitives. Toggle the theme in the
            navigation to check both palettes.
          </p>
        </header>

        {/* 01 — Colour ------------------------------------------------- */}
        <section className="mt-16 sm:mt-20" aria-labelledby="colour-heading">
          <SectionHeading
            id="colour-heading"
            eyebrow="01 — Colour"
            title="Semantic colour tokens"
            description="Raw values live in globals.css as CSS variables. Components only ever reference the semantic Tailwind utilities, so one class works in both themes."
          />

          {/* Rows on a card, with a ringed swatch: a token that matches the
              card colour (e.g. `card` in dark mode) stays visible. */}
          <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
            {palette.map((token) => (
              <li
                key={token.variable}
                className="flex flex-wrap items-center gap-x-4 gap-y-3 p-4 sm:px-6"
              >
                <span
                  className={cn(
                    "h-10 w-10 shrink-0 rounded-lg border border-border",
                    token.swatch,
                  )}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground">{token.name}</p>
                  <p className="text-caption text-muted">{token.usage}</p>
                </div>
                <code className="font-mono text-caption text-secondary">{token.variable}</code>
                <dl className="grid w-full grid-cols-2 gap-4 font-mono text-caption sm:w-56">
                  <div>
                    <dt className="text-muted">dark</dt>
                    <dd className="text-secondary">{token.dark}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">light</dt>
                    <dd className="text-secondary">{token.light}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </section>

        {/* 02 — Typography --------------------------------------------- */}
        <section className="mt-16 sm:mt-20" aria-labelledby="type-heading">
          <SectionHeading
            id="type-heading"
            eyebrow="02 — Typography"
            title="Inter + JetBrains Mono"
            description="Fluid sizes scale with the viewport, so there is no breakpoint-by-breakpoint type juggling."
          />

          <div className="divide-y divide-border rounded-2xl border border-border">
            {typeScale.map((step) => (
              <div key={step.name} className="p-5 sm:p-6">
                <p className="mb-2 font-mono text-caption uppercase tracking-[0.14em] text-muted">
                  {step.name} · {step.meta}
                </p>
                <p className={cn("text-foreground", step.className)}>{step.sample}</p>
              </div>
            ))}
            <div className="p-5 sm:p-6">
              <p className="mb-2 font-mono text-caption uppercase tracking-[0.14em] text-muted">
                Mono · font-mono
              </p>
              <p className="font-mono text-sm text-secondary">
                const role = &quot;AI Engineer&quot;;
              </p>
            </div>
          </div>
        </section>

        {/* 03 — Buttons ------------------------------------------------ */}
        <section className="mt-16 sm:mt-20" aria-labelledby="buttons-heading">
          <SectionHeading
            id="buttons-heading"
            eyebrow="03 — Buttons"
            title="Button variants"
            description="One component covers four visual variants and three sizes. `ButtonLink` shares the same styles for navigation."
          />

          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="mb-4 font-mono text-caption uppercase tracking-[0.14em] text-muted">
                Variants
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button disabled>Disabled</Button>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="mb-4 font-mono text-caption uppercase tracking-[0.14em] text-muted">
                Sizes &amp; icons
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">Small</Button>
                <Button size="md" leadingIcon={Mail}>
                  Medium
                </Button>
                <Button size="lg" trailingIcon={ArrowUpRight}>
                  Large
                </Button>
                <Button variant="secondary" leadingIcon={Check}>
                  With check
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="mb-4 font-mono text-caption uppercase tracking-[0.14em] text-muted">
                Links
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <ButtonLink href="/resume.pdf" leadingIcon={Download}>
                  Download CV
                </ButtonLink>
                <ButtonLink href="https://github.com/MinhNghia2610" variant="secondary">
                  GitHub profile
                </ButtonLink>
                <ButtonLink href="/#projects" variant="ghost" trailingIcon={ArrowUpRight}>
                  View projects
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>

        {/* 04 — Cards -------------------------------------------------- */}
        <section className="mt-16 sm:mt-20" aria-labelledby="cards-heading">
          <SectionHeading
            id="cards-heading"
            eyebrow="04 — Cards"
            title="Card examples"
            description="Surface on card on border — three levels of depth are enough for this template."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-h3 text-foreground">Basic card</h3>
              <p className="mt-2 text-body text-muted">
                A plain raised panel. Use it for quick facts, education entries and list blocks.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/15 blur-2xl"
                aria-hidden="true"
              />
              <p className="relative font-mono text-caption uppercase tracking-[0.14em] text-primary">
                Featured
              </p>
              <h3 className="relative mt-2 text-h3 text-foreground">Accent card</h3>
              <p className="relative mt-2 text-body text-muted">
                Primary at low opacity for emphasis without a second accent colour.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="mb-3 font-mono text-caption uppercase tracking-[0.14em] text-muted">
                Terminal / code
              </p>
              <pre className="overflow-x-auto rounded-xl border border-border bg-background p-4 font-mono text-xs leading-relaxed text-secondary">
                <code>{`> npm run build
✓ Compiled successfully
✓ Static pages generated`}</code>
              </pre>
            </div>

            <div className="card-hover rounded-2xl border border-border bg-card p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-h3 text-foreground">Interactive card</h3>
                <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-0.5 font-mono text-caption text-primary">
                  hover
                </span>
              </div>
              <p className="mt-2 text-body text-muted">
                The <code className="font-mono text-xs text-secondary">card-hover</code> utility adds
                the lift, border and glow used by the project and skill cards.
              </p>
            </div>
          </div>
        </section>

        {/* 05 — Spacing ------------------------------------------------ */}
        <section className="mt-16 sm:mt-20" aria-labelledby="spacing-heading">
          <SectionHeading
            id="spacing-heading"
            eyebrow="05 — Spacing"
            title="Spacing & radius"
            description="Spacing follows Tailwind's 4px base unit. Generous gaps (gap-4 / gap-5) and padding (p-6) keep cards breathable."
          />

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="mb-5 font-mono text-caption uppercase tracking-[0.14em] text-muted">
                Spacing scale
              </p>
              <ul className="space-y-3">
                {spacingScale.map((step) => (
                  <li key={step.token} className="flex items-center gap-4">
                    <code className="w-16 shrink-0 font-mono text-caption text-muted">
                      space-{step.token}
                    </code>
                    <span className={cn("h-2 rounded-full bg-primary", step.className)} />
                    <span className="font-mono text-caption text-secondary">{step.px}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="mb-5 font-mono text-caption uppercase tracking-[0.14em] text-muted">
                Radius &amp; shadow
              </p>
              <ul className="flex flex-wrap gap-3">
                {radii.map((radius) => (
                  <li key={radius.label} className="text-center">
                    <span
                      className={cn(
                        "block h-16 w-16 border border-border bg-surface",
                        radius.className,
                      )}
                    />
                    <code className="mt-2 block font-mono text-caption text-muted">
                      {radius.label}
                    </code>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-4">
                <div className="flex h-20 flex-1 items-center justify-center rounded-xl border border-border bg-surface shadow-card">
                  <code className="font-mono text-caption text-muted">shadow-card</code>
                </div>
                <div className="flex h-20 flex-1 items-center justify-center rounded-xl border border-border bg-surface shadow-glow">
                  <code className="font-mono text-caption text-muted">shadow-glow</code>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Container>
    </main>
  );
}
