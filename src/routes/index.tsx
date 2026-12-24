import { createFileRoute } from "@tanstack/react-router";

import { ArrowButton, CtaBand, SectionHeading } from "@/components/site/Bits";
import { Hero, TrustStrip } from "@/components/site/Hero";
import { Reveal } from "@/components/site/Reveal";
import { PricingSection, WhySection } from "@/components/site/Sections";
import { ServiceChapters } from "@/components/site/Services";
import { ConceptNotice, WorkGrid } from "@/components/site/WorkGrid";

const title = "NyotaOne — Website design and professional business email";
const description =
  "Your business deserves a better digital presence. Professional website design and business email, with clear LAUNCH, GROWTH and BESPOKE packages.";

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
      <ServiceChapters />

      <section className="bg-background">
        <div className="shell pt-10 pb-20 lg:pt-16 lg:pb-28">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              label="Our work"
              title={
                <>
                  Different businesses.
                  <br />
                  <em>Distinctive possibilities.</em>
                </>
              }
            />
            <Reveal delay={120} className="hidden lg:block">
              <ArrowButton to="/our-work" variant="outline">
                See all projects
              </ArrowButton>
            </Reveal>
          </div>
          <ConceptNotice className="mt-7" />
          <div className="mt-10 lg:mt-14">
            <WorkGrid limit={3} swipe />
          </div>
          <div className="mt-8 lg:hidden">
            <ArrowButton to="/our-work" variant="outline" className="w-full">
              See all projects
            </ArrowButton>
          </div>
        </div>
      </section>

      <WhySection />
      <PricingSection />
      <CtaBand />
    </>
  );
}
