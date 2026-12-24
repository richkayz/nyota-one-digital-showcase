import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import type { CSSProperties } from "react";
import { ConceptDesktop, ConceptMobile } from "@/components/mockups/ConceptSite";
import { BrowserFrame, PhoneFrame } from "@/components/mockups/Frames";
import { emailExamples, pricing, websiteServices } from "@/config/site";
import { ugx } from "@/config/quotations";
import { ArrowButton, SectionHeading } from "./Bits";
import { pickProject } from "./Hero";
import { Reveal } from "./Reveal";
import { Constellation } from "./Stars";
const school = pickProject("lakeside");
const ngo = pickProject("tuzimbe");
const shop = pickProject("kikapu");
const club = pickProject("rovers");

/** Three concept websites fanned out, with one of them on a phone. */
function WebsiteScene() {
  return (
    <div
      role="img"
      aria-label="Concept websites for a school, a community organisation and an online shop, shown on desktop and mobile."
      className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-surface lg:rounded-[3rem]"
    >
      <div className="halo absolute inset-0" />
      <div className="absolute top-[9%] -left-[8%] w-[62%] -rotate-6">
        <BrowserFrame url={school.domain}>
          <ConceptDesktop project={school} />
        </BrowserFrame>
      </div>
      <div className="absolute top-[13%] -right-[8%] w-[62%] rotate-6">
        <BrowserFrame url={ngo.domain}>
          <ConceptDesktop project={ngo} />
        </BrowserFrame>
      </div>
      <div
        className="drift absolute top-[34%] left-[9%] w-[74%]"
        style={{ "--drift-duration": "12s" } as CSSProperties}
      >
        <BrowserFrame url={shop.domain}>
          <ConceptDesktop project={shop} />
        </BrowserFrame>
      </div>
      <div
        className="drift absolute right-[6%] -bottom-[8%] w-[21%]"
        style={{ "--drift-duration": "10s", "--drift-delay": "-5s" } as CSSProperties}
      >
        <PhoneFrame>
          <ConceptMobile project={club} />
        </PhoneFrame>
      </div>
    </div>
  );
}

/** A message sent from a branded address, with the team's other addresses around it. */
function EmailScene() {
  const [first = "hello", ...rest] = emailExamples;
  return (
    <div
      role="img"
      aria-label={`An email sent from ${first}@yourbusiness.com instead of a free personal address, with more team addresses such as ${rest.map((name) => `${name}@yourbusiness.com`).join(", ")}.`}
      className="dark relative overflow-hidden rounded-[2rem] bg-background p-5 text-foreground sm:p-10 lg:rounded-[3rem] lg:p-14"
    >
      <div className="halo absolute inset-0 opacity-60" />
      <Constellation className="absolute -top-4 -right-10 w-[60%] text-gold/60" />

      <p className="relative font-mono text-xs text-muted-foreground line-through decoration-brand sm:text-sm">
        yourbusiness2019@freemail.com
      </p>

      <div className="light relative mt-4 rounded-2xl bg-card p-5 text-foreground shadow-mockup sm:p-7">
        <div className="flex items-center gap-3.5">
          <span className="display grid size-11 shrink-0 place-items-center rounded-full bg-gold text-xl sm:size-12">
            Y
          </span>
          <div className="min-w-0">
            <p className="truncate font-semibold">Your Business</p>
            <p className="truncate font-mono text-xs sm:text-sm">
              <span className="font-bold text-brand">{first}</span>
              <span className="text-muted-foreground">@yourbusiness.com</span>
            </p>
          </div>
        </div>
        <p className="display mt-5 text-2xl sm:text-3xl">Your quotation is ready</p>
        <div className="mt-4 space-y-2.5">
          <span className="block h-2 w-full rounded-full bg-foreground/10" />
          <span className="block h-2 w-11/12 rounded-full bg-foreground/10" />
          <span className="block h-2 w-2/3 rounded-full bg-foreground/10" />
        </div>
      </div>

      <ul className="relative mt-5 flex flex-wrap gap-2">
        {rest.map((name) => (
          <li
            key={name}
            className="rounded-full border border-border bg-card/70 px-3.5 py-2 font-mono text-xs sm:text-sm"
          >
            <span className="font-bold text-brand">{name}</span>
            <span className="text-muted-foreground">@yourbusiness.com</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const websiteDescription =
  "From a confident first presence to a dynamic, custom-built experience. We create websites with your business and your customers in mind.";
export const emailDescription =
  "Your name belongs in every conversation. Turn a personal inbox into a professional business identity.";
export function ServiceChapters({
  detailed,
  only,
}: {
  detailed?: boolean;
  only?: "websites" | "email";
}) {
  return (
    <>
      {!detailed && !only && (
        <div className="shell pt-16 lg:pt-24">
          <SectionHeading
            label="What we do / 02 essentials"
            title={
              <>
                A better presence.
                <br />
                <em>By design.</em>
              </>
            }
          />
        </div>
      )}
      {only !== "email" && (
        <section id="websites" className="bg-background">
          <div className="shell grid grid-cols-[minmax(0,1fr)] items-center gap-10 py-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 lg:py-20">
            <Reveal>
              <p className="eyebrow text-brand">01 / Website design & development</p>
              <h2 className="display mt-5 text-4xl sm:text-6xl">
                Not just online.
                <br />
                <em>Unmistakably you.</em>
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
                {websiteDescription}
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {(detailed
                  ? websiteServices
                  : [
                      "Static websites for a strong first impression",
                      "Dynamic websites that grow with your business",
                      "Custom experiences for ambitious ideas",
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="size-4 shrink-0 text-brand" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ArrowButton to="/pricing">Find your website package</ArrowButton>
                <Link
                  to="/website-design"
                  className="mt-4 block text-sm font-semibold text-brand underline underline-offset-4"
                >
                  Website design in Uganda
                </Link>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <WebsiteScene />
            </Reveal>
          </div>
        </section>
      )}
      {only !== "websites" && (
        <section id="business-email" className="bg-background">
          <div className="shell grid grid-cols-[minmax(0,1fr)] items-center gap-12 py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20 lg:py-24">
            <Reveal className="lg:order-last">
              <p className="eyebrow text-brand">02 / Professional business email</p>
              <h2 className="display mt-5 text-4xl sm:text-6xl">
                Every message.
                <br />
                <em>Your identity.</em>
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
                {emailDescription}
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {[
                  "Custom business email addresses",
                  "Access from supported devices",
                  "Clearer communication. Greater credibility.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="size-4 shrink-0 text-brand" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-border pt-6">
                <p className="display text-4xl">{ugx(pricing.email.ugx ?? 100_000)}</p>
                <p className="mt-2 font-semibold">First 3 email addresses</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Standalone offer. No website purchase required.
                </p>
              </div>
              <div className="mt-7">
                <ArrowButton to="/contact">Get Business Email</ArrowButton>
                <Link
                  to="/business-email"
                  className="mt-4 block text-sm font-semibold text-brand underline underline-offset-4"
                >
                  Explore professional business email
                </Link>
              </div>
            </Reveal>
            <Reveal>
              <EmailScene />
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
