import { seoHead, corporateShareImage } from "@/config/seo";
import { createFileRoute } from "@tanstack/react-router";

import { CtaBand, PageHero } from "@/components/site/Bits";
import { ConceptNotice, WorkGrid } from "@/components/site/WorkGrid";

const title = "Website Design Portfolio Uganda | NyotaOne Concepts";
const description =
  "Explore clearly labelled NyotaOne website concepts for travel, schools, NGOs, corporate businesses and retail, with desktop and mobile previews.";

export const Route = createFileRoute("/our-work")({
  head: () => seoHead("/our-work", title, description, { image: corporateShareImage }),
  component: OurWork,
});

function OurWork() {
  return (
    <>
      <PageHero
        label="Our work"
        title={
          <>
            Ideas made <em>tangible.</em>
          </>
        }
        intro="Explore different directions for different ambitions. Open a concept to see its desktop and mobile experience."
      />
      <section className="bg-background">
        <div className="shell pb-20 lg:pb-28">
          <ConceptNotice />
          <div className="mt-10 lg:mt-14">
            <h2 className="sr-only">Concept projects</h2>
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
