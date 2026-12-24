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
        title={
          <>
            Good work <em>speaks for itself.</em>
          </>
        }
        intro="Six directions for six very different organisations. Tap any project for a closer look."
      />
      <section className="bg-background">
        <div className="shell pb-20 lg:pb-28">
          <ConceptNotice />
          <div className="mt-10 lg:mt-14">
            <WorkGrid />
          </div>
        </div>
      </section>
      <CtaBand
        title={
          <>
            Your project <em>could be next.</em>
          </>
        }
      />
    </>
  );
}
