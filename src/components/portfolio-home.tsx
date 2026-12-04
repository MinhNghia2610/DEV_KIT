import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Experience } from "@/components/experience";
import { Contact } from "@/components/contact";

/**
 * The real portfolio homepage, parked here while `src/app/page.tsx` shows the
 * design-system preview. To restore it, make `src/app/page.tsx` render
 * `<PortfolioHome />`.
 */
export function PortfolioHome() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </main>
  );
}
