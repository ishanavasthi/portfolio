import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHead } from "@/components/layout/section-head";
import { ProjectShowcaseCard } from "@/components/projects/project-showcase-card";
import { featuredProjects, projects } from "@/lib/projects";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";

/**
 * Home-page highlight reel. The full, filterable archive lives at /projects.
 */
const LEADS = 2;

export function Projects() {
  const leads = featuredProjects.slice(0, LEADS);
  const rest = featuredProjects.slice(LEADS);

  return (
    <section id="projects" className="border-b border-border py-[88px]">
      <div className="mx-auto max-w-[1080px] px-6">
        <Reveal direction="up">
          <SectionHead index="01" title="Selected projects" />
        </Reveal>

        <StaggerGroup className="grid gap-x-6 gap-y-12 md:grid-cols-2">
          {leads.map((p, i) => (
            <StaggerItem key={p.slug}>
              <ProjectShowcaseCard project={p} index={i + 1} lead />
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Its own group, so the second tier waits until it is scrolled to. */}
        <StaggerGroup className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <StaggerItem key={p.slug}>
              <ProjectShowcaseCard project={p} index={LEADS + i + 1} />
            </StaggerItem>
          ))}

          <StaggerItem className="col-span-full">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 font-mono text-[13px] text-muted-foreground transition-colors duration-[180ms] ease-out hover:text-accent"
            >
              View all {projects.length} projects
              <ArrowRight
                className="size-3.5 transition-transform duration-[180ms] ease-out group-hover:translate-x-[3px]"
                aria-hidden
              />
            </Link>
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}
