import { createFileRoute } from "@tanstack/react-router";

import { CtaBand, PageHero } from "@/components/site/Bits";
import { ConceptNotice, WorkGrid } from "@/components/site/WorkGrid";

const title = "Our Work — Website design concepts | NyotaOne";
const description =
  "Explore NyotaOne website concepts for corporate businesses, schools, NGOs, personal brands, sports organisations and online shops.";

export const Route = createFileRoute("/our-work")({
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
  component: OurWork,
});

function OurWork() {
  return (
    <>
      <PageHero
        label="Our work"
        title="Good work speaks for itself."
        intro="Six directions for six very different organisations. Open any project to see how it looks on desktop and mobile."
      />
      <section className="bg-background">
        <div className="shell py-20 lg:py-28">
          <ConceptNotice />
          <div className="mt-14">
            <WorkGrid />
          </div>
        </div>
      </section>
      <CtaBand title="Your project could be next." button="Start Your Project" />
    </>
  );
}
