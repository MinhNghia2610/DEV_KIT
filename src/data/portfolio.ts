/**
 * Devfolio Kit — single source of truth for all portfolio content.
 *
 * Content below reflects https://github.com/MinhNghia2610 (profile README and
 * featured repositories). Edit this file to personalise the site; you should not
 * need to touch any component to change text, links, projects or skills.
 */

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type SocialIcon =
  | "github"
  | "linkedin"
  | "x"
  | "facebook"
  | "youtube"
  | "website"
  | "mail";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIcon;
}

export type SkillIcon =
  | "ai"
  | "frontend"
  | "backend"
  | "language"
  | "database"
  | "tool";

export interface SkillGroup {
  title: string;
  icon: SkillIcon;
  skills: string[];
}

export interface Project {
  name: string;
  description: string;
  tech: string[];
  /** Image placed in /public, e.g. "/images/projects/foo.png". Optional. */
  thumbnail?: string;
  github?: string;
  demo?: string;
  year?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  description: string;
  highlights: string[];
  tech?: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  description?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  avatar: string;
  location: string;
  email: string;
  /** Path to your CV inside /public. Leave empty to hide the button. */
  resumeUrl: string;
  status: string;
  socials: SocialLink[];
}

export interface AboutContent {
  heading: string;
  paragraphs: string[];
  goals: string[];
  facts: { label: string; value: string }[];
}

export interface SeoConfig {
  title: string;
  description: string;
  /** Canonical site URL, e.g. "https://yourname.dev". */
  url: string;
  ogImage: string;
  keywords: string[];
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

export const seo: SeoConfig = {
  title: "Nghia Le — AI Engineer & Full-Stack Developer",
  description:
    "AI Engineer in Ho Chi Minh City building production-ready RAG systems, LLM integrations and full-stack web apps with Python, TypeScript, Next.js and NestJS.",
  url: "https://example.com",
  ogImage: "/images/og.jpg",
  keywords: [
    "AI engineer portfolio",
    "RAG",
    "LLM integration",
    "prompt engineering",
    "fullstack developer",
    "Python",
    "TypeScript",
    "Next.js",
    "Vietnam developer",
  ],
};

export const profile: Profile = {
  name: "Nghia Le",
  role: "AI Engineer & Full-Stack Developer",
  tagline:
    "I build production-ready AI systems — RAG pipelines, LLM-powered assistants and the full-stack apps around them.",
  bio: "AI Engineer and full-stack developer based in Ho Chi Minh City. I treat AI as an engineering teammate — using it for design, code generation, review and debugging to ship faster without compromising quality.",
  avatar: "/images/avatar.jpg",
  location: "Ho Chi Minh City, Vietnam",
  email: "devminhnghia2610@gmail.com",
  resumeUrl: "/resume.pdf",
  status: "Open to remote AI roles",
  socials: [
    { label: "GitHub", href: "https://github.com/MinhNghia2610", icon: "github" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/nghia-le-045377245/",
      icon: "linkedin",
    },
    { label: "Email", href: "mailto:devminhnghia2610@gmail.com", icon: "mail" },
  ],
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const about: AboutContent = {
  heading: "About me",
  paragraphs: [
    "I'm an AI Engineer and Full-Stack Developer based in Ho Chi Minh City. Most of my work sits where LLMs meet real products: retrieval-augmented generation, AI voice assistants and the web apps that make them usable.",
    "I don't just build AI — I build with it. My workflow treats models as engineering teammates: Claude for architecture and planning, Cursor for implementation, multi-model review for security and logic checks, and AI-assisted debugging when something breaks.",
    "That AI-native approach has carried me through 17 public repositories, from an AI-native Linux operating system to an e-commerce platform with JWT auth, payment flows and an admin dashboard. I'm currently open to remote roles in AI Engineering, Prompt Engineering and AI Evaluation.",
  ],
  goals: [
    "Ship more open-source, AI-powered tools",
    "Go deeper on RAG quality, evaluation and agent orchestration",
    "Bring AI-native engineering practices to a product team",
  ],
  facts: [
    { label: "Based in", value: "Ho Chi Minh City, VN" },
    { label: "Focus", value: "AI Engineering · RAG · LLM integration" },
    { label: "Languages", value: "Vietnamese, English" },
    { label: "Availability", value: "Remote AI roles" },
  ],
};

export const skills: SkillGroup[] = [
  {
    title: "AI Engineering",
    icon: "ai",
    skills: [
      "RAG",
      "FAISS",
      "sentence-transformers",
      "OpenAI API",
      "Gemini",
      "Llama 3",
      "Ollama",
      "Prompt Engineering",
    ],
  },
  {
    title: "Frontend",
    icon: "frontend",
    skills: ["React", "Next.js 14", "TypeScript", "Tailwind CSS", "Vite"],
  },
  {
    title: "Backend",
    icon: "backend",
    skills: ["Node.js", "NestJS", "Flask", "REST APIs", "JWT Auth"],
  },
  {
    title: "Languages",
    icon: "language",
    skills: ["Python", "TypeScript", "JavaScript", "SQL", "HTML/CSS", "Rust"],
  },
  {
    title: "Database & Infra",
    icon: "database",
    skills: ["PostgreSQL", "Redis", "Prisma", "SQLite", "Docker"],
  },
  {
    title: "Tools & Automation",
    icon: "tool",
    skills: [
      "Git",
      "GitHub Actions",
      "n8n",
      "Turborepo",
      "pnpm",
      "Linux",
      "Odoo",
    ],
  },
];

export const projects: Project[] = [
  {
    name: "AIOS",
    description:
      "An AI-native operating system built on Arch Linux that turns AI from an application into a core OS layer — a Python platform core with Rust for sandboxing and performance-critical hot paths.",
    tech: ["Python", "Rust", "Linux", "Arch Linux"],
    thumbnail: "/images/projects/aios.png",
    github: "https://github.com/MinhNghia2610/AI-OS",
  },
  {
    name: "RAG Chatbot System",
    description:
      "Production-ready RAG pipeline with FAISS vector search, sentence-transformers embeddings and dual-backend LLM support: OpenAI with a local fallback.",
    tech: ["Python", "FAISS", "sentence-transformers", "OpenAI"],
    thumbnail: "/images/projects/rag.png",
    github: "https://github.com/MinhNghia2610/RAG",
  },
  {
    name: "OLLIE — AI Voice Assistant",
    description:
      "Vietnamese-first desktop voice assistant: speech-to-text input, Gemini 2.5 Flash for natural responses, text-to-speech output, music playback and live weather — with both a desktop UI and a CLI mode.",
    tech: ["Python", "Gemini", "Speech-to-Text", "TTS"],
    thumbnail: "/images/projects/ollie.png",
    github: "https://github.com/MinhNghia2610/OLLIE--AI-Assisstant",
  },
  {
    name: "Vest E-Commerce",
    description:
      "Full-stack menswear storefront in a Turborepo monorepo: a Next.js 14 client, a Vite + React admin dashboard and a NestJS REST API with JWT auth and payment flows.",
    tech: ["Next.js 14", "NestJS", "TypeScript", "PostgreSQL", "Turborepo"],
    thumbnail: "/images/projects/vest.png",
    github: "https://github.com/MinhNghia2610/Vest_Ecommerce",
  },
  {
    name: "ChefBot",
    description:
      "AI kitchen assistant built with Flask and the OpenAI API: meal planning, recipe generation, dietary tracking and step-by-step cooking guidance.",
    tech: ["Python", "Flask", "OpenAI"],
    thumbnail: "/images/projects/chefbot.png",
    github: "https://github.com/MinhNghia2610/ChefBot",
  },
  {
    name: "Restaurant POS + AI Chatbot",
    description:
      "Restaurant point of sale with an integrated recommendation chatbot running locally on Ollama and Llama 3, built with React, Vite and a Python backend.",
    tech: ["React", "Vite", "Tailwind CSS", "Ollama", "Llama 3", "Python"],
    thumbnail: "/images/projects/restaurant.png",
    github: "https://github.com/MinhNghia2610/WEB_RESTAURANT_01",
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Independent AI & Full-Stack Developer",
    company: "Open-source & self-directed projects",
    period: "2024 — Present",
    location: "Ho Chi Minh City, Vietnam",
    description:
      "Designing and shipping AI-native applications end to end — from retrieval and prompting to UI, API and deployment.",
    highlights: [
      "Shipped 6 production-focused projects spanning RAG, AI voice assistants and full-stack commerce",
      "Built a dual-backend RAG system on FAISS and sentence-transformers with an OpenAI + local LLM fallback",
      "Worked AI-natively across every build: Claude for architecture, Cursor for implementation, multi-model review for security",
    ],
    tech: ["Python", "TypeScript", "Next.js", "NestJS", "PostgreSQL", "Docker"],
  },
];

export const education: EducationItem[] = [
  {
    degree: "ICS 421 — Database Management Systems (Capstone)",
    school: "University of Advanced Technology",
    period: "2026",
    description:
      "Capstone project: AI Smart Banking Platform — a complete software documentation package covering architecture, database design and AI integration.",
  },
];

export const certifications: Certification[] = [];

export const contact = {
  heading: "Let's build something intelligent",
  description:
    "I'm open to remote opportunities in AI Engineering, Prompt Engineering and AI Evaluation. Email is the fastest way to reach me — I usually reply within a day.",
};

export const footer = {
  note: "Designed and built with Next.js, TypeScript and Tailwind CSS.",
};
