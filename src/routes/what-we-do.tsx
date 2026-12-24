import { createFileRoute } from "@tanstack/react-router";

import { ConceptDesktop, ConceptMobile } from "@/components/mockups/ConceptSite";
import { BrowserFrame, PhoneFrame } from "@/components/mockups/Frames";
import { ArrowButton, CtaBand, PageHero } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { PricingSection, ProcessSection } from "@/components/site/Sections";
import {
  EmailExamples,
  IncludedList,
  emailDescription,
  websiteDescription,
} from "@/components/site/Services";
import { projects } from "@/config/projects";
import { emailServices, websiteServices } from "@/config/site";

const title = "What We Do — Website design & business email | NyotaOne";
const description =
  "Two essential services from one digital partner: website design and development, and professional business email addresses for your organisation.";

export const Route = createFileRoute("/what-we-do")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WhatWeDo,
});

function WhatWeDo() {
  const showcase = projects[1];
  return (
    <>
      <PageHero
        label="What we do"
        title="Two essential services. One powerful digital partner."
        intro="We focus on the two things every organisation needs to be taken seriously online: a website that works hard, and email that carries your own name."
      />

      <section id="websites" className="bg-background">
        <div className="shell grid gap-14 py-24 lg:grid-cols-2 lg:gap-20 lg:py-36">
          <Reveal>
            <p className="eyebrow text-brand">01 — Websites</p>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] font-semibold tracking-tight sm:text-6xl">
              Website Design &amp; Development
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {websiteDescription}
            </p>
            <div className="mt-10 border-t border-border pt-8">
              <IncludedList items={websiteServices} columns />
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ArrowButton to="/contact">Start a website project</ArrowButton>
              <ArrowButton to="/our-work" variant="outline">
                See our work
              </ArrowButton>
            </div>
          </Reveal>

          {showcase && (
            <Reveal delay={120} className="relative self-center pr-[8%] pb-[10%]">
              <BrowserFrame url={showcase.domain}>
                <ConceptDesktop project={showcase} eager />
              </BrowserFrame>
              <div className="absolute right-0 bottom-0 w-[22%]">
                <PhoneFrame>
                  <ConceptMobile project={showcase} eager />
                </PhoneFrame>
              </div>
              <p className="mt-4 text-xs tracking-wide text-muted-foreground">
                Concept demonstration: {showcase.name}
              </p>
            </Reveal>
          )}
        </div>
      </section>

      <section id="business-email" className="dark bg-background text-foreground">
        <div className="shell grid gap-14 py-24 lg:grid-cols-2 lg:gap-20 lg:py-36">
          <Reveal className="order-last self-center lg:order-first">
            <div className="border border-border bg-card p-6 sm:p-10">
              <p className="eyebrow text-muted-foreground">Your name on every message</p>
              <EmailExamples className="mt-6" />
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Replace <span className="font-mono text-foreground">yourbusiness.com</span> with
                your own name, and every email you send carries your brand.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow text-brand">02 — Email</p>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] font-semibold tracking-tight sm:text-6xl">
              Professional Business Email
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {emailDescription}
            </p>
            <div className="mt-10 border-t border-border pt-8">
              <IncludedList items={emailServices} columns />
            </div>
            <div className="mt-10">
              <ArrowButton to="/contact">Get business email</ArrowButton>
            </div>
          </Reveal>
        </div>
      </section>

      <ProcessSection />
      <PricingSection />
      <CtaBand />
    </>
  );
}
