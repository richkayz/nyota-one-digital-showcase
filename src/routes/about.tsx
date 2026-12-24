import { createFileRoute } from "@tanstack/react-router";

import { ArrowButton, CtaBand, Eyebrow, PageHero, SectionHeading } from "@/components/site/Bits";
import { Logo } from "@/components/site/Logo";
import { Reveal } from "@/components/site/Reveal";
import { WhySection } from "@/components/site/Sections";
import { Star } from "@/components/site/Stars";
import { audiences, brand } from "@/config/site";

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
      <PageHero
        label="About NyotaOne"
        title={
          <>
            A better way to <em>show up digitally.</em>
          </>
        }
      />

      <section className="bg-background">
        <div className="shell grid gap-10 pb-20 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20 lg:pb-32">
          <Reveal>
            <Logo large />
            <p className="display mt-6 text-2xl italic text-brand">{brand.tagline}</p>
          </Reveal>
          <Reveal delay={120}>
            <Eyebrow>Who we are</Eyebrow>
            <p className="display mt-5 text-3xl leading-[1.15] text-balance sm:text-5xl">
              NyotaOne is a digital design and development brand helping businesses, organisations
              and professionals establish a stronger online presence.
            </p>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
              We believe a good website should be beautiful, useful and built around the people it
              serves.
            </p>
            <div className="mt-9">
              <ArrowButton to="/contact">Let's Work Together</ArrowButton>
            </div>
          </Reveal>
        </div>
      </section>

      <WhySection />

      <section className="bg-background">
        <div className="shell py-20 lg:py-32">
          <SectionHeading
            label="Who we work with"
            title={
              <>
                Built for ambition, <em>wherever it starts.</em>
              </>
            }
            intro="For businesses with a clear ambition, in Uganda and beyond."
          />
          <ul className="mt-12 flex flex-wrap gap-x-3 gap-y-3 lg:mt-16">
            {audiences.map((audience, index) => (
              <li key={audience}>
                <Reveal delay={(index % 3) * 80}>
                  <span className="display flex items-center gap-3 rounded-full border border-border bg-card px-5 py-3 text-xl sm:px-7 sm:py-4 sm:text-3xl">
                    <Star className="size-3 shrink-0 text-gold sm:size-4" />
                    {audience}
                  </span>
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
