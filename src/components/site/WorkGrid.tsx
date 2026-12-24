import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";

import { ConceptDesktop, ConceptMobile } from "@/components/mockups/ConceptSite";
import { BrowserFrame, PhoneFrame } from "@/components/mockups/Frames";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { projects, type Project } from "@/config/projects";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

function ConceptBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-brand/50 px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-brand uppercase",
        className,
      )}
    >
      Concept demonstration
    </span>
  );
}

/** One project as a panel in the concept's own colours, with its website rising from the bottom. */
function ProjectTile({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article
      className={cn(
        project.theme,
        "group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-concept-soft text-concept-ink transition-transform duration-700 ease-out-expo hover:-translate-y-1.5 lg:rounded-[2.5rem]",
      )}
    >
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 p-6 sm:p-9">
        <div className="min-w-0">
          <p className="eyebrow opacity-70">{project.industry} · Concept</p>
          <h3 className="display mt-3 text-4xl sm:text-5xl">
            <button
              type="button"
              onClick={onOpen}
              aria-label={`View project: ${project.name}`}
              className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-[inherit] focus-visible:outline-hidden focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
            >
              {project.name}
            </button>
          </h3>
        </div>
        <span
          aria-hidden="true"
          className="grid size-12 shrink-0 place-items-center rounded-full border border-concept-ink/30 transition-colors duration-500 group-hover:border-transparent group-hover:bg-concept-accent group-hover:text-concept-accent-ink"
        >
          <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" />
        </span>
      </div>

      <div className="relative mt-auto px-6 pt-2 sm:px-9">
        <div className="relative translate-y-[5%] transition-transform duration-700 ease-out-expo group-hover:translate-y-[1%]">
          <div className="w-[88%]">
            <BrowserFrame url={project.domain} className="rounded-b-none">
              <ConceptDesktop project={project} />
            </BrowserFrame>
          </div>
          <div className="absolute right-0 bottom-0 w-[23%] translate-y-[12%] transition-transform duration-700 ease-out-expo group-hover:-rotate-3">
            <PhoneFrame>
              <ConceptMobile project={project} />
            </PhoneFrame>
          </div>
        </div>
      </div>
    </article>
  );
}

const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-7",
  "lg:col-span-5",
];

/**
 * Portfolio of concept projects. Each opens a closer look at its desktop and mobile design.
 * With `swipe`, phones get a row of panels to swipe through instead of a long stack.
 */
export function WorkGrid({ limit, swipe }: { limit?: number; swipe?: boolean }) {
  const [active, setActive] = useState<Project | null>(null);
  const [style, setStyle] = useState("All");
  const filtered = style === "All" ? projects : projects.filter((item) => item.industry === style);
  const shown = limit ? filtered.slice(0, limit) : filtered;

  return (
    <>
      {!limit && (
        <div role="group" aria-label="Explore website styles" className="mb-8 flex flex-wrap gap-2">
          {["All", ...new Set(projects.map((item) => item.industry))].map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={style === item}
              onClick={() => setStyle(item)}
              className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold ${style === item ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-surface"}`}
            >
              {item}
            </button>
          ))}
        </div>
      )}
      <div
        className={cn(
          "gap-5 lg:grid lg:grid-cols-12",
          swipe
            ? "no-scrollbar -mx-5 flex snap-x snap-mandatory overflow-x-auto px-5 pb-2 md:-mx-10 md:px-10 lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0"
            : "grid grid-cols-[minmax(0,1fr)]",
        )}
        {...(swipe ? { role: "list", "aria-label": "Concept projects" } : {})}
      >
        {shown.map((project, index) => {
          const span = spans[index % spans.length] ?? "lg:col-span-6";
          return (
            <Reveal
              key={project.id}
              delay={(index % 2) * 120}
              className={cn(span, swipe && "w-[86%] shrink-0 snap-center sm:w-[60%] lg:w-auto")}
            >
              <div className="h-full" {...(swipe ? { role: "listitem" } : {})}>
                <ProjectTile project={project} onOpen={() => setActive(project)} />
              </div>
            </Reveal>
          );
        })}
      </div>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-h-[92dvh] max-w-[min(72rem,calc(100vw-1.5rem))] gap-0 overflow-y-auto rounded-3xl p-0 sm:rounded-3xl">
          {active && (
            <>
              <div
                className={cn(
                  active.theme,
                  "relative overflow-hidden bg-concept-soft px-5 pt-14 pb-8 sm:px-12 sm:pt-12",
                )}
              >
                <div className="grid grid-cols-[minmax(0,1fr)_22%] items-end gap-4 sm:gap-8">
                  <BrowserFrame url={active.domain}>
                    <ConceptDesktop project={active} eager />
                  </BrowserFrame>
                  <PhoneFrame>
                    <ConceptMobile project={active} eager />
                  </PhoneFrame>
                </div>
              </div>
              <div className="grid gap-8 p-6 sm:p-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
                <DialogHeader className="text-left">
                  <ConceptBadge className="mb-3 self-start" />
                  <p className="eyebrow text-brand">{active.industry}</p>
                  <DialogTitle className="display text-4xl font-normal sm:text-5xl">
                    {active.name}
                  </DialogTitle>
                  <DialogDescription className="max-w-2xl pt-2 text-base leading-relaxed">
                    {active.description} This is a design concept created by NyotaOne to show what
                    we can build, not a completed client project.
                  </DialogDescription>
                </DialogHeader>
                <Button asChild size="xl" className="shrink-0">
                  <Link to="/pricing">
                    Explore packages
                    <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

export function ConceptNotice({ className }: { className?: string }) {
  return (
    <p className={cn("max-w-2xl text-sm leading-relaxed text-muted-foreground", className)}>
      <ConceptBadge className="mr-3 mb-2" />
      Design concepts created by NyotaOne to demonstrate our approach. Client projects will be added
      as they launch.
    </p>
  );
}
