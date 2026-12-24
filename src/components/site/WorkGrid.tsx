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
        "inline-flex items-center border border-brand/50 px-2.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-brand uppercase",
        className,
      )}
    >
      Concept demonstration
    </span>
  );
}

function ProjectCard({
  project,
  wide,
  onOpen,
}: {
  project: Project;
  wide: boolean;
  onOpen: () => void;
}) {
  return (
    <article className="group flex h-full flex-col">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View project: ${project.name}`}
        className={cn(
          "relative block w-full cursor-pointer overflow-hidden bg-surface text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-hidden",
          wide ? "aspect-[4/3] sm:aspect-[16/10]" : "aspect-[4/3] lg:aspect-[11/10]",
        )}
      >
        <div
          className={cn(
            "absolute top-[11%] transition-transform duration-700 ease-out-expo group-hover:-translate-y-3",
            wide ? "left-[7%] w-[78%]" : "left-[7%] w-[86%] lg:w-[104%]",
          )}
        >
          <BrowserFrame url={project.domain}>
            <ConceptDesktop project={project} />
          </BrowserFrame>
        </div>
        <div
          className={cn(
            "absolute bottom-[-12%] transition-transform duration-700 ease-out-expo group-hover:-translate-y-5 group-hover:-rotate-2",
            wide ? "right-[6%] w-[19%]" : "right-[7%] w-[24%] lg:w-[30%]",
          )}
        >
          <PhoneFrame>
            <ConceptMobile project={project} />
          </PhoneFrame>
        </div>
        <span className="absolute top-4 left-4 bg-background/90 px-2.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-foreground uppercase">
          Concept
        </span>
      </button>

      <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-6">
        <div className="min-w-0">
          <p className="eyebrow text-brand">{project.industry}</p>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            {project.name}
          </h3>
          <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpen}
          className="group/view mt-1 inline-flex shrink-0 cursor-pointer items-center gap-2 border-b border-foreground pb-1 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
        >
          View project
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/view:translate-x-0.5 group-hover/view:-translate-y-0.5" />
        </button>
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

/** Portfolio of concept projects. Each opens a closer look at its desktop and mobile design. */
export function WorkGrid({ limit }: { limit?: number }) {
  const [active, setActive] = useState<Project | null>(null);
  const shown = limit ? projects.slice(0, limit) : projects;

  return (
    <>
      <div className="grid gap-x-8 gap-y-16 lg:grid-cols-12">
        {shown.map((project, index) => {
          const span = spans[index % spans.length] ?? "lg:col-span-6";
          return (
            <Reveal key={project.id} className={span} delay={(index % 2) * 120}>
              <ProjectCard
                project={project}
                wide={span === "lg:col-span-7"}
                onOpen={() => setActive(project)}
              />
            </Reveal>
          );
        })}
      </div>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-h-[92vh] max-w-[min(72rem,calc(100vw-1.5rem))] gap-0 overflow-y-auto p-0 sm:rounded-md">
          {active && (
            <>
              <div className="relative overflow-hidden bg-surface px-5 pt-14 pb-8 sm:px-12 sm:pt-12">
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
                  <DialogTitle className="font-display text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
                    {active.name}
                  </DialogTitle>
                  <DialogDescription className="max-w-2xl pt-2 text-base leading-relaxed">
                    {active.description} This is a design concept created by NyotaOne to show what
                    we can build, not a completed client project.
                  </DialogDescription>
                </DialogHeader>
                <Button asChild size="xl" className="shrink-0">
                  <Link to="/contact">
                    Start a project like this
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
      The projects shown here are design concepts created by NyotaOne to demonstrate our approach.
      Client projects will be added as they launch.
    </p>
  );
}
