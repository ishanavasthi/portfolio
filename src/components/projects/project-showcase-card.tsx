import Link from "next/link";
import { ProjectVideo } from "@/components/projects/project-video";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";

export function ProjectShowcaseCard({
  project,
  index,
  lead = false,
}: {
  project: Project;
  index: number;
  /** The two half-width cards that open the section. */
  lead?: boolean;
}) {
  // The card as a whole goes to the repo; the demo/live chip is its own target.
  // Falling back to `live` keeps projects with no public repo clickable.
  const cardHref = project.github ?? project.live;
  if (!cardHref) return null;
  // Only worth its own link when it points somewhere the card doesn't already.
  const demoHref = project.live !== cardHref ? project.live : undefined;
  // Derived from `live`, not `demoHref`, so the label stays right in the
  // no-repo case where the card itself is already the demo target.
  const demoLabel = project.live?.includes("video") ? "demo" : "live";

  return (
    /*
      Stretched-link pattern, not a card-wide <a>. An anchor cannot nest inside
      another anchor — the parser hoists the inner one out — so the card is a
      plain div and the primary link projects an ::after overlay across it.
      That keeps both targets real anchors: middle-click, cmd-click, "copy link
      address", and tab order all behave, which a click handler wouldn't give us.

      `data-project-card` is what ProjectVideo listens on for hover and focus.
    */
    <div data-project-card className="group relative">
      {project.video ? (
        <ProjectVideo
          video={project.video}
          sizes={
            lead
              ? "(min-width: 1080px) 504px, (min-width: 768px) 50vw, 100vw"
              : "(min-width: 1080px) 328px, (min-width: 640px) 50vw, 100vw"
          }
          className="transition-colors duration-[180ms] ease-out group-hover:border-accent/60"
        />
      ) : null}

      <div className="relative mt-5 overflow-hidden border-t border-border pt-4">
        {/* Trace sweep: a signal blip crossing the caption's top border on
            hover. The gradient lives only in the tail of a full-width strip,
            so the -100% → 100% keyframe translate carries it edge to edge;
            when it ends the resting -translate-x-full hides it again. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px -translate-x-full bg-[linear-gradient(90deg,transparent_0%,transparent_62%,var(--agent-signal)_86%,transparent_100%)] opacity-70 group-hover:animate-[trace-sweep_0.8s_linear_1] motion-reduce:group-hover:animate-none"
        />
        <div className="flex items-baseline justify-between gap-4">
          <h3
            className={cn(
              "font-semibold tracking-[-0.01em] text-foreground transition-colors duration-[180ms] ease-out group-hover:text-accent",
              lead ? "text-[22px]" : "text-lg",
            )}
          >
            <Link
              href={cardHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} — ${project.github ? "source on GitHub" : demoLabel}`}
              className="rounded-[2px] outline-offset-4 after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-accent"
            >
              {project.name}
            </Link>
          </h3>
          <span className="font-mono text-xs text-muted-foreground">
            {String(index).padStart(3, "0")}
          </span>
        </div>

        <p
          className={cn(
            "mt-1.5 leading-[1.6] text-[var(--text-dim)]",
            lead ? "text-[15px]" : "text-sm",
          )}
        >
          {project.headline}
        </p>

        <div className="mt-3 flex items-baseline justify-between gap-4 font-mono text-[11px] text-muted-foreground">
          <span>{project.tech.slice(0, lead ? 4 : 2).join(" · ")}</span>
          <span className="flex shrink-0 gap-3.5">
            {/* Not a link: this labels the card's own target, which the
                stretched overlay above already covers. */}
            {project.github && <span>code ↗</span>}
            {demoHref ? (
              // Lifted out of the overlay's stacking order so the click lands
              // here instead of falling through to the repo.
              <Link
                href={demoHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} ${demoLabel}`}
                className="relative z-10 rounded-[2px] outline-offset-4 transition-colors duration-[180ms] ease-out hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
              >
                {demoLabel} ↗
              </Link>
            ) : (
              project.live && <span>{demoLabel} ↗</span>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
