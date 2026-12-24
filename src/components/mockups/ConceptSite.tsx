import { ArrowRight, Menu } from "lucide-react";

import type { Project } from "@/config/projects";
import { cn } from "@/lib/utils";

type Props = { project: Project; eager?: boolean };

function Photo({
  project,
  eager,
  className,
  position,
}: Props & { className?: string; position?: string }) {
  return (
    <img
      src={project.image}
      alt=""
      width={1280}
      height={800}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      style={{ objectPosition: position ?? project.focus }}
      className={cn("size-full object-cover", className)}
    />
  );
}

function Strip({ project, count }: { project: Project; count: number }) {
  return (
    <div
      className="grid border-t border-concept-ink/15"
      style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
    >
      {project.strip.slice(0, count).map((item, i) => (
        <div
          key={item.label}
          className={cn("p-[1.6em]", i > 0 && "border-l border-concept-ink/15")}
        >
          <p className="text-[0.85em] font-semibold tracking-[0.18em] text-concept-accent uppercase">
            {item.label}
          </p>
          <p className="mt-[0.5em] text-[1.15em] leading-tight font-medium">{item.text}</p>
        </div>
      ))}
    </div>
  );
}

function Cta({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-[0.6em] bg-concept-accent px-[1.4em] py-[0.9em] text-[1.05em] font-semibold text-concept-accent-ink">
      {label}
      <ArrowRight className="size-[1.1em]" />
    </span>
  );
}

/**
 * A miniature website drawn in code for one concept project. Everything is sized in em
 * against the frame's width, so the same design stays sharp at any size.
 */
export function ConceptDesktop({ project, eager }: Props) {
  const { layout } = project;
  return (
    <div
      aria-hidden="true"
      className={cn(
        "@container aspect-[16/10] w-full overflow-hidden bg-concept-bg font-sans text-concept-ink select-none",
        project.theme,
      )}
    >
      <div className="relative flex size-full flex-col text-[1.25cqw]">
        {layout === "overlay" && (
          <>
            <Photo project={project} {...(eager ? { eager } : {})} className="absolute inset-0" />
            <div className="absolute inset-0 bg-linear-to-r from-concept-bg via-concept-bg/75 to-concept-bg/0" />
          </>
        )}
        <div className="relative flex items-center justify-between px-[3em] py-[1.8em]">
          <span className="font-concept text-[1.45em] font-bold tracking-tight">
            {project.name}
          </span>
          <div className="flex items-center gap-[2.2em] text-[1em] font-medium">
            {project.nav.map((item) => (
              <span key={item} className="opacity-80">
                {item}
              </span>
            ))}
            <span className="border border-concept-ink/40 px-[1em] py-[0.5em]">Contact</span>
          </div>
        </div>

        {layout === "overlay" && (
          <div className="relative flex flex-1 flex-col justify-center px-[3em] pb-[1em]">
            <p className="text-[0.9em] font-semibold tracking-[0.2em] text-concept-accent uppercase">
              {project.eyebrow}
            </p>
            <p className="mt-[0.35em] max-w-[9.5em] font-concept text-[4.6em] leading-[1.02] font-bold tracking-tight">
              {project.headline}
            </p>
            <p className="mt-[1.1em] max-w-[24em] text-[1.25em] leading-snug opacity-80">
              {project.sub}
            </p>
            <div className="mt-[2em]">
              <Cta label={project.cta} />
            </div>
          </div>
        )}

        {layout === "split" && (
          <div className="relative grid flex-1 grid-cols-[1fr_1.05fr] gap-[2.5em] px-[3em] pb-[2em]">
            <div className="flex flex-col justify-center">
              <p className="text-[0.9em] font-semibold tracking-[0.2em] text-concept-accent uppercase">
                {project.eyebrow}
              </p>
              <p className="mt-[0.35em] font-concept text-[4em] leading-[1.03] font-bold tracking-tight">
                {project.headline}
              </p>
              <p className="mt-[1.1em] max-w-[22em] text-[1.2em] leading-snug opacity-80">
                {project.sub}
              </p>
              <div className="mt-[1.8em]">
                <Cta label={project.cta} />
              </div>
            </div>
            <div className="relative overflow-hidden">
              <Photo project={project} {...(eager ? { eager } : {})} />
            </div>
          </div>
        )}

        {layout === "shop" && (
          <div className="relative grid flex-1 grid-cols-[0.9fr_1.4fr] gap-[2.5em] px-[3em] pb-[2em]">
            <div className="flex flex-col justify-center">
              <p className="text-[0.9em] font-semibold tracking-[0.2em] text-concept-accent uppercase">
                {project.eyebrow}
              </p>
              <p className="mt-[0.35em] font-concept text-[3.7em] leading-[1.03] font-bold tracking-tight">
                {project.headline}
              </p>
              <p className="mt-[1.1em] text-[1.2em] leading-snug opacity-80">{project.sub}</p>
              <div className="mt-[1.8em]">
                <Cta label={project.cta} />
              </div>
            </div>
            <div className="grid grid-cols-[1.5fr_1fr] gap-[1.2em]">
              <div className="overflow-hidden bg-concept-soft">
                <Photo project={project} {...(eager ? { eager } : {})} />
              </div>
              <div className="grid grid-rows-2 gap-[1.2em]">
                <div className="overflow-hidden bg-concept-soft">
                  <Photo project={project} position="18% 85%" className="scale-[2.1]" />
                </div>
                <div className="overflow-hidden bg-concept-soft">
                  <Photo project={project} position="88% 80%" className="scale-[2.1]" />
                </div>
              </div>
            </div>
          </div>
        )}

        <div className={cn("relative", layout === "overlay" && "bg-concept-bg/85")}>
          <Strip project={project} count={3} />
        </div>
      </div>
    </div>
  );
}

export function ConceptMobile({ project, eager }: Props) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "@container aspect-[9/18] w-full overflow-hidden bg-concept-bg font-sans text-concept-ink select-none",
        project.theme,
      )}
    >
      <div className="flex size-full flex-col text-[4.1cqw]">
        <div className="flex items-center justify-between px-[1.4em] pt-[2.6em] pb-[1em]">
          <span className="font-concept text-[1.15em] font-bold tracking-tight">
            {project.name}
          </span>
          <Menu className="size-[1.5em]" />
        </div>
        <div className="mx-[1.4em] aspect-[4/3] overflow-hidden bg-concept-soft">
          <Photo project={project} {...(eager ? { eager } : {})} />
        </div>
        <div className="flex flex-1 flex-col px-[1.4em] pt-[1.4em]">
          <p className="text-[0.72em] font-semibold tracking-[0.18em] text-concept-accent uppercase">
            {project.eyebrow}
          </p>
          <p className="mt-[0.3em] font-concept text-[2.1em] leading-[1.05] font-bold tracking-tight">
            {project.headline}
          </p>
          <p className="mt-[0.8em] text-[0.95em] leading-snug opacity-80">{project.sub}</p>
          <div className="mt-[1.2em] text-[0.85em]">
            <Cta label={project.cta} />
          </div>
        </div>
        <div className="text-[0.72em]">
          <Strip project={project} count={2} />
        </div>
      </div>
    </div>
  );
}
