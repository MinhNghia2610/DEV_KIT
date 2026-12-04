# Devfolio Kit

A modern developer portfolio starter kit built with Next.js, TypeScript and Tailwind CSS.
All personal content lives in one config file, so you can launch your portfolio without
editing components. The shipped content is sourced from
[github.com/MinhNghia2610](https://github.com/MinhNghia2610).

## Features

- Hero, About, Skills, Projects, Experience & Education, Contact sections
- Dark / light mode with no flash on load, remembered in `localStorage`
- Fully responsive from mobile to desktop
- Single content file: `src/data/portfolio.ts`
- SEO metadata, Open Graph and Twitter card images
- Accessible: semantic landmarks, skip link, visible focus styles, labelled icon links
- No database, no backend, no authentication — static and fast to deploy

## Requirements

- Node.js LTS (20 or newer)
- npm (or pnpm / yarn / bun)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

### Scripts

| Command             | Description                        |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Start the development server       |
| `npm run build`     | Production build                   |
| `npm run start`     | Serve the production build         |
| `npm run lint`      | Run ESLint                         |
| `npm run typecheck` | Type-check the project             |

## Design system

Styling is built on **Tailwind CSS v4** (CSS-first config, no `tailwind.config.ts`).

- **Tokens** live in `src/app/globals.css` as CSS variables (`:root` = light, `.dark` =
dark) and are exposed as Tailwind utilities with `@theme inline`. Use the semantic names,
never raw hex: `bg-background`, `bg-surface`, `bg-card`, `border-border`,
`text-foreground`, `text-secondary`, `text-muted`, `bg-primary`, `hover:bg-primary-hover`.
- **Type scale** — fluid sizes that need no breakpoints: `text-display`, `text-h1`,
`text-h2`, `text-h3`, `text-lead`, `text-body`, `text-caption`. Fonts are Inter
(`font-sans`) and JetBrains Mono (`font-mono`), loaded with `next/font` in `layout.tsx`.
- **Primitives** in `src/components/ui/`:
  - `Button` / `ButtonLink` — `primary | secondary | outline | ghost`, `sm | md | lg`,
    optional `leadingIcon` / `trailingIcon`. Both accept `className`.
  - `Container` — centred content column with the shared page padding (`size`, `as`).
  - `SectionHeading` — eyebrow + title + description (`level`, `align`, `id`).
- **Utilities** — `text-gradient`, `bg-grid`, `card-hover`, `shadow-glow`, `shadow-card`,
  plus the `animate-fade-up` entrance animation.

`src/app/page.tsx` currently renders a **temporary design-system preview** (palette,
typography, buttons, cards, spacing). The portfolio homepage is preserved in
`src/components/portfolio-home.tsx`; render `<PortfolioHome />` from `src/app/page.tsx`
to restore it.

## Customising your portfolio

Everything you need to change is in **`src/data/portfolio.ts`**:

1. **`seo`** — page title, description, site URL, OG image, keywords.
2. **`profile`** — name, role, tagline, bio, location, email, social links,
   status badge and the path to your CV.
3. **`navLinks`** — navigation items. Keep the `href` values in sync with section ids.
4. **`about`** — paragraphs, goals and quick facts.
5. **`skills`** — grouped skills: frontend, backend, languages, database, tools.
6. **`projects`** — at least three projects with tech, GitHub and demo links.
7. **`experience` / `education` / `certifications`** — your history.
8. **`contact` / `footer`** — contact copy and footer note.

Section ids map to files in `src/components/`; you should not need to edit them.

### Images

Replace these files in `public/images/` with your own artwork:

| File                           | Used for                     |
| ------------------------------ | ---------------------------- |
| `avatar.jpg`                   | Hero portrait (square)       |
| `projects/aios.png`            | Project thumbnail (16:9)      |
| `projects/rag.png`             | Project thumbnail (16:9)      |
| `projects/ollie.png`           | Project thumbnail (16:9)      |
| `projects/vest.png`            | Project thumbnail (16:9)      |
| `projects/chefbot.png`         | Project thumbnail (16:9)      |
| `projects/restaurant.png`      | Project thumbnail (16:9)      |
| `og.jpg`                       | Social share image (1200×630) |

Remove a project's `thumbnail` to fall back to a generated gradient card.

### CV download

The **Download CV** button links to `/resume.pdf`. Replace `public/resume.pdf` with your
own CV. To hide the button, set `resumeUrl` to an empty string in `profile`.

### Social icons

Supported `icon` values in `profile.socials`:
`github`, `linkedin`, `x`, `facebook`, `youtube`, `website`, `mail`.

## Deploying

### Vercel (recommended)

1. Push the project to a GitHub repository.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Framework is detected automatically — no environment variables are required.

### Any Node host

```bash
npm ci
npm run build
npm run start
```

## Notes

- No secrets or API keys belong in the source. Keep `.env` files local; they are ignored.
- The project intentionally has no database, CMS, auth or payment integration.
