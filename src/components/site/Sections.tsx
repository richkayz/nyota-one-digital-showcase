import { useState } from "react";

import { type Price, pricing, processSteps, values } from "@/config/site";
import { formatUgx, formatUsd } from "@/lib/format-price";
import { cn } from "@/lib/utils";

import { ArrowButton, SectionHeading } from "./Bits";
import { Reveal } from "./Reveal";
import { Constellation } from "./Stars";

/** Navy panel set into the page: the brand's four promises as a numbered list. */
export function WhySection() {
  return (
    <section className="bg-background px-3 py-4 sm:px-5">
      <div className="dark relative mx-auto max-w-[96rem] overflow-hidden rounded-[2rem] bg-background text-foreground lg:rounded-[3rem]">
        <Constellation className="pointer-events-none absolute -top-4 -right-20 w-[28rem] text-gold/50 lg:right-auto lg:bottom-10 lg:left-10 lg:top-auto" />
        <div className="shell relative grid gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20 lg:py-32">
          <SectionHeading
            label="Why NyotaOne"
            className="lg:sticky lg:top-32 lg:self-start"
            title={
              <>
                We don't just build websites. <em>We build digital confidence.</em>
              </>
            }
          />
          <ol>
            {values.map((value, index) => (
              <li key={value.title} className="border-t border-border last:border-b">
                <Reveal delay={index * 80}>
                  <div className="group grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-4 py-8 sm:grid-cols-[6rem_minmax(0,1fr)] lg:py-10">
                    <span
                      aria-hidden="true"
                      className="display text-5xl text-brand italic transition-transform duration-700 ease-out-expo group-hover:translate-x-2 sm:text-6xl"
                    >
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="display text-3xl sm:text-4xl">{value.title}</h3>
                      <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
                        {value.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Five-step timeline. Hovering, focusing or tapping a step fills the line up to it. */
export function ProcessSection() {
  const [active, setActive] = useState(0);
  const progress = (active / (processSteps.length - 1)) * 100;

  return (
    <section className="bg-background">
      <div className="shell py-20 lg:py-32">
        <SectionHeading
          label="Our process"
          title={
            <>
              From first conversation to <em>long after launch.</em>
            </>
          }
        />

        <div className="relative mt-14 lg:mt-20">
          <div
            aria-hidden="true"
            className="absolute top-0 left-6 h-full w-px bg-border lg:top-6 lg:left-0 lg:h-px lg:w-full"
          >
            <div
              className="hidden h-full bg-gold transition-[width] duration-700 ease-out-expo lg:block"
              style={{ width: `${progress}%` }}
            />
            <div
              className="w-full bg-gold transition-[height] duration-700 ease-out-expo lg:hidden"
              style={{ height: `${progress}%` }}
            />
          </div>

          <ol className="relative grid gap-9 lg:grid-cols-5 lg:gap-6">
            {processSteps.map((step, index) => {
              const reached = index <= active;
              return (
                <li key={step.title}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                    aria-pressed={index === active}
                    className="group grid w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)] gap-5 text-left focus-visible:outline-hidden lg:block"
                  >
                    <span
                      className={cn(
                        "display flex size-12 items-center justify-center rounded-full border text-xl transition-colors duration-500 group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2",
                        reached
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-muted-foreground",
                      )}
                    >
                      {index + 1}
                    </span>
                    <span className="block lg:mt-8 lg:pr-4">
                      <span
                        className={cn(
                          "display block text-3xl transition-colors duration-500 lg:text-4xl",
                          index === active ? "text-brand italic" : "text-foreground",
                        )}
                      >
                        {step.title}
                      </span>
                      <span className="mt-2 block leading-relaxed text-muted-foreground">
                        {step.text}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Shows a service's confirmed starting price, or says it is on request when none is confirmed. */
export function PriceTag({ price }: { price: Price }) {
  const ugx = formatUgx(price);
  const usd = formatUsd(price);
  const main = ugx ?? usd;

  return (
    <div>
      <p className="eyebrow text-muted-foreground">{main ? "Starting from" : "Starting price"}</p>
      <p className="display mt-2 text-5xl whitespace-nowrap sm:text-6xl">{main ?? "On request"}</p>
      {main && price.billingLabel && (
        <p className="mt-2 text-sm font-semibold text-brand">{price.billingLabel}</p>
      )}
      {ugx && usd && <p className="mt-3 text-lg text-muted-foreground">or from {usd}</p>}
      <p className="mt-3 leading-relaxed text-muted-foreground">
        {main ? price.note : "Tell us what you need and we'll send a quotation for your project."}
      </p>
    </div>
  );
}

/** Both starting prices side by side as a simple price list, with the way to a quotation. */
export function PricingSection() {
  const rows = [
    { title: "Website Design & Development", price: pricing.websites },
    { title: "Professional Business Email", price: pricing.email },
  ];
  return (
    <section id="pricing" className="bg-surface">
      <div className="shell grid gap-12 py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20 lg:py-32">
        <div>
          <SectionHeading
            label="Pricing"
            title={
              <>
                Clear from <em>the start.</em>
              </>
            }
            intro="A simple annual website package with design included free. Custom projects receive their own quotation before any work begins."
          />
          <Reveal delay={120} className="mt-9">
            <ArrowButton to="/contact" hash="quotation">
              Get an Instant Quote
            </ArrowButton>
          </Reveal>
        </div>

        <ul className="self-center">
          {rows.map((row, index) => {
            const amount = formatUgx(row.price) ?? formatUsd(row.price);
            return (
              <li key={row.title} className="border-t border-foreground/20 last:border-b">
                <Reveal delay={index * 100}>
                  <div className="py-8">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-4">
                      <h3 className="text-lg font-semibold">{row.title}</h3>
                      <span
                        aria-hidden="true"
                        className="hidden min-w-6 flex-1 border-b border-dotted border-foreground/40 sm:block"
                      />
                      <p className="display text-4xl whitespace-nowrap sm:text-5xl">
                        {amount && (
                          <span className="eyebrow mr-3 align-middle text-muted-foreground">
                            from
                          </span>
                        )}
                        {amount ?? "On request"}
                      </p>
                    </div>
                    {amount && row.price.billingLabel && (
                      <p className="mt-2 text-sm font-semibold text-brand">
                        {row.price.billingLabel}
                      </p>
                    )}
                    {amount && <p className="mt-3 text-muted-foreground">{row.price.note}</p>}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
