import { seoHead, corporateShareImage } from "@/config/seo";
import { createFileRoute } from "@tanstack/react-router";

import { CtaBand, PageHero } from "@/components/site/Bits";
import { PricingSection, ProcessSection } from "@/components/site/Sections";
import { ServiceChapters } from "@/components/site/Services";

const title = "Website Design and Business Email in Uganda | NyotaOne";
const description =
  "Explore website design and development and professional business email for Ugandan businesses, schools, travel operators and organisations.";

export const Route = createFileRoute("/what-we-do")({
  head: () => seoHead("/what-we-do", title, description, { image: corporateShareImage }),
  component: WhatWeDo,
});

function WhatWeDo() {
  return (
    <>
      <PageHero
        label="What we do"
        title={
          <>
            Two services. <em>One partner.</em>
          </>
        }
        intro="A website that works hard, and email that carries your own name."
      />
      <ServiceChapters detailed />
      <PricingSection />
      <ProcessSection />
      <CtaBand />
    </>
  );
}
