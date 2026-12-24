import { createFileRoute } from "@tanstack/react-router";

import { ArrowButton, CtaBand, PageHero, SectionHeading } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { WhySection } from "@/components/site/Sections";
import { audiences } from "@/config/site";

const title = "About NyotaOne — A better way to show up digitally";
const description =
  "NyotaOne is a digital design and development brand helping businesses, organisations and professionals establish a stronger online presence.";

export const Route = createFileRoute("/about")({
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
  component: About,
});

function About() {
  return (
    <>
      <PageHero label="About NyotaOne" title="A better way to show up digitally." />

      <section className="bg-background">
        <div className="shell grid gap-12 py-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:py-36">
          <Reveal>
            <p className="eyebrow text-brand">Who we are</p>
            <p className="mt-5 font-display text-2xl leading-snug font-semibold tracking-tight">
              Digital presence.
              <br />
              Built differently.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p className="font-display text-3xl leading-[1.2] font-medium tracking-tight text-balance sm:text-4xl">
              NyotaOne is a digital design and development brand helping businesses, organisations
              and professionals establish a stronger online presence.
            </p>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              We believe that a good website should be beautiful, useful and built around the
              people it serves. We combine creative thinking, thoughtful design and practical
              technology to deliver digital experiences that make a difference.
            </p>
            <div className="mt-10">
              <ArrowButton to="/contact">Let's Work Together</ArrowButton>
            </div>
          </Reveal>
        </div>
      </section>

      <WhySection />

      <section className="bg-surface">
        <div className="shell py-24 lg:py-36">
          <SectionHeading
            label="Who we work with"
            title="Built for ambition, wherever it starts."
            intro="Uganda is home, and our clients are everywhere. We work with organisations of every size that want to be taken seriously online."
          />
          <ul className="mt-14 grid border-t border-border sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((audience, index) => (
              <li key={audience} className="border-b border-border">
                <Reveal delay={(index % 3) * 80}>
                  <div className="flex items-baseline gap-5 py-6 sm:pr-8">
                    <span className="font-display text-xs font-semibold tracking-[0.2em] text-brand">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-xl font-medium tracking-tight">
                      {audience}
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand button="Let's Work Together" />
    </>
  );
}
