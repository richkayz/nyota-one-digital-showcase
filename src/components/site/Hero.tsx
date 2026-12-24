import { useRef, type CSSProperties, type PointerEvent } from "react";

import { ConceptDesktop } from "@/components/mockups/ConceptSite";
import { BrowserFrame } from "@/components/mockups/Frames";
import { projects, type Project } from "@/config/projects";

import { ArrowButton } from "./Bits";

function pick(id: string): Project {
  const project = projects.find((p) => p.id === id);
  if (!project) throw new Error(`Unknown concept project: ${id}`);
  return project;
}

const corporate = pick("meridian");
const school = pick("lakeside");
const creative = pick("kikapu");

function Layer({
  project,
  depth,
  className,
  drift,
  eager,
}: {
  project: Project;
  depth: number;
  className: string;
  drift: CSSProperties;
  eager?: boolean;
}) {
  return (
    <div
      className={className}
      style={{
        transform: `translate3d(calc(var(--px, 0) * ${depth}px), calc(var(--py, 0) * ${depth}px), 0)`,
        transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      <div className="drift" style={drift}>
        <BrowserFrame url={project.domain}>
          <ConceptDesktop project={project} {...(eager ? { eager } : {})} />
        </BrowserFrame>
      </div>
    </div>
  );
}

/** Three overlapping concept websites that drift gently and lean towards the pointer. */
function HeroStage() {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--px", ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3));
    el.style.setProperty("--py", ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3));
  };
  const onLeave = () => {
    ref.current?.style.setProperty("--px", "0");
    ref.current?.style.setProperty("--py", "0");
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      role="img"
      aria-label="Three concept website designs by NyotaOne: a corporate advisory firm, a school and an online shop, shown in overlapping browser windows."
      className="rise relative mx-auto aspect-[10/9] w-full max-w-7xl sm:aspect-[16/6.7]"
      style={{ "--rise-delay": "450ms" } as CSSProperties}
    >
      <Layer
        project={school}
        depth={-14}
        className="absolute top-[4%] left-0 w-[62%] sm:top-[18%] sm:w-[42%]"
        drift={{ "--drift-duration": "11s", "--drift-delay": "-3s" } as CSSProperties}
      />
      <Layer
        project={creative}
        depth={-22}
        className="absolute top-[12%] right-0 w-[62%] sm:top-[24%] sm:w-[42%]"
        drift={{ "--drift-duration": "13s", "--drift-delay": "-7s" } as CSSProperties}
      />
      <Layer
        project={corporate}
        depth={26}
        eager
        className="absolute top-[36%] left-1/2 z-10 w-[88%] -translate-x-1/2 sm:top-0 sm:w-[54%]"
        drift={{ "--drift-duration": "9s" } as CSSProperties}
      />
    </div>
  );
}

export function Hero() {
  return (
    <section className="dark relative overflow-hidden bg-background text-foreground">
      <div aria-hidden="true" className="grid-lines absolute inset-0" />
      <div className="shell relative pt-32 lg:pt-40">
        <p className="eyebrow rise text-brand">Digital design &amp; development studio</p>
        <h1 className="mt-6 font-display text-[clamp(2.75rem,8.6vw,8.25rem)] leading-[0.96] font-semibold tracking-[-0.035em]">
          <span className="rise block" style={{ "--rise-delay": "80ms" } as CSSProperties}>
            Make your digital
          </span>
          <span className="rise block" style={{ "--rise-delay": "170ms" } as CSSProperties}>
            presence <span className="text-brand">impossible</span>
          </span>
          <span
            className="rise block text-brand"
            style={{ "--rise-delay": "260ms" } as CSSProperties}
          >
            to ignore.
          </span>
        </h1>

        <div
          className="rise mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"
          style={{ "--rise-delay": "360ms" } as CSSProperties}
        >
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            We design exceptional websites and professional business email identities that help
            ambitious businesses, organisations and individuals build trust and stand out.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ArrowButton to="/contact">Start Your Project</ArrowButton>
            <ArrowButton to="/our-work" variant="outline">
              Explore Our Work
            </ArrowButton>
          </div>
        </div>
      </div>

      <div className="shell relative mt-16 lg:mt-20">
        <HeroStage />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-background to-transparent"
      />
    </section>
  );
}

const audiences = ["Businesses", "Organisations", "Schools", "Professionals", "Teams"];

export function TrustStrip() {
  return (
    <section className="dark border-y border-border bg-background text-foreground">
      <div className="shell flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between">
        <p className="eyebrow text-brand">Built for ambition</p>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 font-display text-lg font-medium sm:text-xl">
          {audiences.map((audience, index) => (
            <li key={audience} className="flex items-center gap-5">
              {index > 0 && <span aria-hidden="true" className="h-5 w-px bg-border" />}
              {audience}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
