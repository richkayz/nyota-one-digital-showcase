import { Check } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import { ConceptDesktop, ConceptMobile } from "@/components/mockups/ConceptSite";
import { BrowserFrame, PhoneFrame } from "@/components/mockups/Frames";
import { emailExamples, emailServices, pricing, websiteServices, type Price } from "@/config/site";
import { cn } from "@/lib/utils";

import { ArrowButton, Eyebrow, SectionHeading } from "./Bits";
import { pickProject } from "./Hero";
import { Reveal } from "./Reveal";
import { PriceTag } from "./Sections";
import { Constellation } from "./Stars";

export const websiteDescription =
  "Your website should do more than exist. It should build trust and turn visitors into customers.";
export const emailDescription =
  "Branded email addresses that make every message look like it comes from a serious business.";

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

function Chapter({
  id,
  number,
  label,
  title,
  description,
  price,
  included,
  visual,
  flip,
  children,
}: {
  id: string;
  number: string;
  label: string;
  title: ReactNode;
  description: string;
  price: Price;
  included?: string[];
  visual: ReactNode;
  flip?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className="bg-background">
      <div className="shell grid items-center gap-10 py-14 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <Reveal className="lg:col-span-5">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="display text-6xl text-gold italic lg:text-7xl">
              {number}
            </span>
            <Eyebrow>{label}</Eyebrow>
          </div>
          <h2 className="display mt-4 text-[2.6rem] text-balance sm:text-6xl">{title}</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
          {included && (
            <ul className="mt-7 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] leading-snug">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8 border-t border-border pt-7">
            <PriceTag price={price} />
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>
        </Reveal>
        <Reveal delay={120} className={cn("lg:col-span-7", flip && "lg:order-first")}>
          {visual}
        </Reveal>
      </div>
    </section>
  );
}

/**
 * NyotaOne's two services, each with its own scene and starting price.
 * `detailed` adds what each service includes and sends visitors straight to an enquiry.
 */
export function ServiceChapters({ detailed }: { detailed?: boolean }) {
  return (
    <>
      {!detailed && (
        <div className="bg-background">
          <div className="shell pt-20 lg:pt-32">
            <SectionHeading
              label="What we do"
              title={
                <>
                  Two services. <em>One partner.</em>
                </>
              }
            />
          </div>
        </div>
      )}

      <Chapter
        id="websites"
        number="01"
        label="Websites"
        title={
          <>
            Website Design <em>&amp; Development</em>
          </>
        }
        description={websiteDescription}
        price={pricing.websites}
        visual={<WebsiteScene />}
        {...(detailed ? { included: websiteServices } : {})}
      >
        {detailed ? (
          <>
            <ArrowButton to="/contact">Start a website project</ArrowButton>
            <ArrowButton to="/our-work" variant="outline">
              See our work
            </ArrowButton>
          </>
        ) : (
          <ArrowButton to="/what-we-do" hash="websites">
            Explore Website Services
          </ArrowButton>
        )}
      </Chapter>

      <Chapter
        id="business-email"
        number="02"
        label="Email"
        title={
          <>
            Professional <em>Business Email</em>
          </>
        }
        description={emailDescription}
        price={pricing.email}
        visual={<EmailScene />}
        flip
        {...(detailed ? { included: emailServices } : {})}
      >
        {detailed ? (
          <ArrowButton to="/contact">Get business email</ArrowButton>
        ) : (
          <ArrowButton to="/what-we-do" hash="business-email">
            Explore Business Email
          </ArrowButton>
        )}
      </Chapter>
    </>
  );
}
