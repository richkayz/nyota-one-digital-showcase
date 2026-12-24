import { createFileRoute } from "@tanstack/react-router";

import { CtaBand, PageHero } from "@/components/site/Bits";
import { PricingSection, ProcessSection } from "@/components/site/Sections";
import { ServiceChapters } from "@/components/site/Services";

const title = "What We Do — Website design and business email | NyotaOne";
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
