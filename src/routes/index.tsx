import { createFileRoute } from "@tanstack/react-router";

import { ArrowButton, CtaBand, SectionHeading } from "@/components/site/Bits";
import { Hero, TrustStrip } from "@/components/site/Hero";
import { Reveal } from "@/components/site/Reveal";
import { PricingSection, ProcessSection, WhySection } from "@/components/site/Sections";
import { ServicesSection } from "@/components/site/Services";
import { ConceptNotice, WorkGrid } from "@/components/site/WorkGrid";

const title = "NyotaOne — Website design & professional business email";
const description =
  "Make your digital presence impossible to ignore. NyotaOne designs exceptional websites and professional business email identities for ambitious businesses, organisations and individuals.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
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
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesSection />

      <section className="bg-surface">
        <div className="shell py-24 lg:py-36">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading label="Our work" title="Good work speaks for itself." />
            <Reveal delay={120}>
              <ArrowButton to="/our-work" variant="outline">
                See all projects
              </ArrowButton>
            </Reveal>
          </div>
          <ConceptNotice className="mt-8" />
          <div className="mt-14">
            <WorkGrid limit={4} />
          </div>
        </div>
      </section>

      <WhySection />
      <ProcessSection />
      <PricingSection />

      <section className="bg-surface">
        <div className="shell grid gap-12 py-24 lg:grid-cols-2 lg:gap-20 lg:py-36">
          <SectionHeading label="About NyotaOne" title="A better way to show up digitally." />
          <Reveal delay={120} className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              NyotaOne is a digital design and development brand helping businesses, organisations
              and professionals establish a stronger online presence.
            </p>
            <p>
              We believe that a good website should be beautiful, useful and built around the
              people it serves.
            </p>
            <div className="pt-4">
              <ArrowButton to="/about" variant="outline">
                More about us
              </ArrowButton>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
