import { Mail, ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";
import { ConceptDesktop, ConceptMobile } from "@/components/mockups/ConceptSite";
import { BrowserFrame, PhoneFrame } from "@/components/mockups/Frames";
import { projects, type Project } from "@/config/projects";
import { ArrowButton } from "./Bits";

export function pickProject(id: string): Project {
  const project = projects.find((item) => item.id === id);
  if (!project) throw new Error(`Unknown concept project: ${id}`);
  return project;
}
const directions = [
  { id: "safari", label: "Travel" },
  { id: "meridian", label: "Corporate" },
  { id: "kikapu", label: "Commerce" },
];
function HeroStage() {
  const [active, setActive] = useState("safari");
  const project = pickProject(active);
  return (
    <div className="relative min-w-0">
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="eyebrow text-muted-foreground">The possibilities / Concept previews</p>
        <ArrowUpRight className="size-5 text-brand" />
      </div>
      <div className="studio-stage relative aspect-[1.18/1]">
        <div className="absolute inset-x-5 top-[7%] bottom-[4%] bg-surface" />
        <div className="absolute inset-x-0 top-[3%] -rotate-2" key={active}>
          <div className="quote-enter">
            <BrowserFrame url={project.domain}>
              <ConceptDesktop project={project} eager />
            </BrowserFrame>
          </div>
        </div>
        <div className="absolute right-[2%] bottom-0 w-[25%] rotate-3">
          <PhoneFrame>
            <ConceptMobile project={project} />
          </PhoneFrame>
        </div>
        <div className="absolute bottom-[8%] left-[3%] flex max-w-[71%] items-center gap-3 border border-border bg-card p-3 shadow-lift sm:p-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
            <Mail className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="eyebrow text-muted-foreground text-[9px]">
              Your business. Your identity.
            </p>
            <p className="mt-1 truncate font-mono text-xs sm:text-sm">info@yourbusiness.com</p>
          </div>
          <Check className="size-4 shrink-0 text-brand" />
        </div>
      </div>
      <div
        role="group"
        aria-label="Explore concept styles"
        className="mt-5 flex items-center gap-1 border-t border-border pt-4"
      >
        {directions.map((item, index) => (
          <button
            type="button"
            key={item.id}
            aria-label={item.label}
            aria-pressed={active === item.id}
            onClick={() => setActive(item.id)}
            className={`min-h-11 flex-1 px-2 text-xs font-semibold transition-colors sm:text-sm ${active === item.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-surface"}`}
          >
            <span className="mr-2 opacity-60">0{index + 1}</span>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="shell grid items-center gap-12 pt-28 pb-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] lg:gap-14 lg:pt-40 lg:pb-20">
        <div className="min-w-0">
          <p className="eyebrow rise flex items-center gap-3 text-brand">
            <span className="size-2 rounded-full bg-brand" />
            Digital presence. Built differently.
          </p>
          <h1 className="display rise mt-6 text-[clamp(3.1rem,12vw,5rem)] leading-[1.02] lg:text-[clamp(4rem,6.1vw,6.5rem)]">
            Your business
            <br />
            deserves a<br />
            <em>
              better digital
              <br />
              presence.
            </em>
          </h1>
          <p className="mt-7 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            Professional websites and business email that help you build credibility, connect with
            customers and move forward.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ArrowButton to="/what-we-do">Explore Our Services</ArrowButton>
            <ArrowButton to="/pricing" variant="outline">
              Get a Quote
            </ArrowButton>
          </div>
          <div className="mt-10 flex items-center gap-4 border-t border-border pt-6">
            <p className="text-xs font-semibold text-muted-foreground">
              Two essentials.
              <br />
              One digital partner.
            </p>
            <span className="h-8 w-px bg-border" />
            <p className="text-sm font-semibold">
              Websites <span className="mx-2 text-brand">/</span> Business email
            </p>
          </div>
        </div>
        <HeroStage />
      </div>
    </section>
  );
}
export function TrustStrip() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="shell flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="eyebrow text-muted-foreground">For your next chapter</p>
        <p className="text-sm font-semibold sm:text-base">
          Small businesses <span className="mx-3 text-brand">/</span> Growing teams{" "}
          <span className="mx-3 text-brand">/</span> Big ideas
        </p>
      </div>
    </section>
  );
}
