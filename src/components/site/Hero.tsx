import { Mail } from "lucide-react";
import { useState, type CSSProperties } from "react";

import { ConceptDesktop, ConceptMobile } from "@/components/mockups/ConceptSite";
import { BrowserFrame, PhoneFrame } from "@/components/mockups/Frames";
import { projects, type Project } from "@/config/projects";
import { pricing } from "@/config/site";
import { formatUgx } from "@/lib/format-price";

import { ArrowButton, Eyebrow } from "./Bits";
import { Constellation, Star } from "./Stars";

export function pickProject(id: string): Project {
  const project = projects.find((p) => p.id === id);
  if (!project) throw new Error(`Unknown concept project: ${id}`);
  return project;
}

const directions = [
  { id: "safari", label: "Travel" },
  { id: "meridian", label: "Corporate" },
  { id: "kikapu", label: "Commerce" },
];
const mobile = pickProject("kikapu");

/** A concept website on desktop and phone, resting on a navy slab, with a branded email address. */
function HeroStage() {
  const [active, setActive] = useState("meridian");
  const desktop = pickProject(active);
  return (
    <div className="min-w-0">
      <div
        role="img"
        aria-label="A concept website by NyotaOne shown in a browser window and on a phone, beside a branded business email address."
        className="rise relative mx-auto aspect-[10/9] w-full max-w-xl lg:max-w-none"
        style={{ "--rise-delay": "420ms" } as CSSProperties}
      >
        <div className="dark absolute top-[20%] right-0 bottom-[5%] left-[12%] overflow-hidden rounded-[2rem] bg-background lg:-right-[10%] lg:rounded-[3rem]">
          <div className="halo absolute inset-0 opacity-70" />
          <Constellation className="absolute -right-6 bottom-2 w-[70%] text-gold/70" />
        </div>
        <div
          className="drift absolute top-0 left-0 w-[88%] -rotate-2"
          style={{ "--drift-duration": "11s" } as CSSProperties}
        >
          <BrowserFrame url={desktop.domain}>
            <ConceptDesktop project={desktop} eager />
          </BrowserFrame>
        </div>
        <div
          className="drift absolute right-[3%] bottom-0 w-[29%] rotate-3"
          style={{ "--drift-duration": "9s", "--drift-delay": "-4s" } as CSSProperties}
        >
          <PhoneFrame>
            <ConceptMobile project={mobile} eager />
          </PhoneFrame>
        </div>
        <div
          className="drift absolute bottom-[11%] left-0 flex items-center gap-2.5 rounded-full bg-card py-2 pr-4 pl-2 font-mono text-[11px] shadow-lift sm:text-sm"
          style={{ "--drift-duration": "10s", "--drift-delay": "-2s" } as CSSProperties}
        >
          <span className="grid size-7 place-items-center rounded-full bg-gold text-foreground sm:size-8">
            <Mail className="size-3.5" />
          </span>
          <span>
            <span className="font-bold">hello</span>
            <span className="text-muted-foreground">@yourbusiness.com</span>
          </span>
        </div>
      </div>
      <div role="group" aria-label="Explore concept styles" className="mt-6 flex gap-2">
        {directions.map((item) => (
          <button
            type="button"
            key={item.id}
            aria-label={item.label}
            aria-pressed={active === item.id}
            onClick={() => setActive(item.id)}
            className={`min-h-11 flex-1 rounded-full border px-2 text-xs font-semibold transition-colors sm:text-sm ${active === item.id ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:bg-surface"}`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  const facts = [
    { label: "Websites from", value: formatUgx(pricing.websites) },
    { label: "Business email from", value: formatUgx(pricing.email) },
  ].filter((fact) => fact.value);

  return (
    <section className="relative overflow-hidden bg-background">
      <div aria-hidden="true" className="halo absolute inset-0" />
      <div className="shell relative grid gap-12 pt-28 pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-14 lg:pt-40 lg:pb-24">
        <div className="min-w-0">
          <Eyebrow className="rise">Websites · Business email</Eyebrow>
          <h1 className="display mt-6 text-[clamp(3.6rem,17vw,5.5rem)] leading-[0.92] lg:text-[clamp(5rem,8vw,8.5rem)]">
            <span className="rise block" style={{ "--rise-delay": "80ms" } as CSSProperties}>
              Websites
            </span>
            <span className="rise block" style={{ "--rise-delay": "170ms" } as CSSProperties}>
              that make
            </span>
            <span
              className="rise flex items-start gap-3"
              style={{ "--rise-delay": "260ms" } as CSSProperties}
            >
              <span>
                you <em>shine.</em>
              </span>
              <Star className="twinkle mt-[0.12em] size-[0.32em] shrink-0 text-gold" />
            </span>
          </h1>

          <div className="rise" style={{ "--rise-delay": "360ms" } as CSSProperties}>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Professional website design and business email for ambitious businesses,
              organisations and individuals in Uganda.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ArrowButton to="/what-we-do">Explore Our Services</ArrowButton>
              <ArrowButton to="/pricing" variant="outline">
                Get a Quote
              </ArrowButton>
            </div>
            {facts.length > 0 && (
              <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-border pt-6 sm:flex sm:gap-12">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-xs font-semibold text-muted-foreground">{fact.label}</dt>
                    <dd className="display mt-1 text-2xl whitespace-nowrap max-[350px]:text-xl sm:text-3xl">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>

        <HeroStage />
      </div>
    </section>
  );
}

const audiences = ["Businesses", "Organisations", "Schools", "Professionals", "Teams"];

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-background">
      <div className="shell flex flex-col gap-4 py-7 lg:flex-row lg:items-center lg:justify-between">
        <p className="eyebrow text-muted-foreground">Built for ambition</p>
        <ul className="display flex flex-wrap items-center gap-x-4 gap-y-2 text-2xl italic sm:text-3xl">
          {audiences.map((audience) => (
            <li key={audience} className="flex items-center gap-4">
              <Star className="size-3 text-gold" />
              {audience}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
