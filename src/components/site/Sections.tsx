import { useState } from "react";

import { type Price, pricing, processSteps, values } from "@/config/site";
import { formatUgx, formatUsd } from "@/lib/format-price";
import { cn } from "@/lib/utils";

import { ArrowButton, SectionHeading } from "./Bits";
import { Reveal } from "./Reveal";

export function WhySection() {
  return (
    <section className="dark relative overflow-hidden bg-background text-foreground">
      <div className="shell py-24 lg:py-36">
        <SectionHeading
          label="Why NyotaOne"
          title={
            <>
              We don't just build websites. <span className="text-brand">We build digital confidence.</span>
            </>
          }
        />
        <ol className="mt-16 grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <li
              key={value.title}
              className="group border-b border-border sm:odd:border-r lg:border-r lg:last:border-r-0"
            >
              <Reveal delay={index * 90} className="h-full">
                <div className="flex h-full flex-col px-0 py-10 transition-colors duration-500 group-hover:bg-card sm:px-8">
                  <span className="font-display text-sm font-semibold tracking-[0.2em] text-brand">
                    0{index + 1}
                  </span>
                  <h3 className="mt-10 font-display text-2xl font-semibold tracking-tight lg:mt-20">
                    {value.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{value.text}</p>
                  <span
                    aria-hidden="true"
                    className="mt-8 block h-px w-full origin-left scale-x-0 bg-brand transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
                  />
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Five-step timeline. Hovering, focusing or tapping a step fills the line up to it. */
export function ProcessSection() {
  const [active, setActive] = useState(0);
  const progress = (active / (processSteps.length - 1)) * 100;

  return (
    <section className="bg-surface">
      <div className="shell py-24 lg:py-36">
        <SectionHeading
          label="Our process"
          title="From first conversation to long after launch."
          intro="Five clear stages keep every project focused, transparent and on track."
        />

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute top-0 left-5 h-full w-px bg-border lg:top-5 lg:left-0 lg:h-px lg:w-full"
          >
            <div
              className="hidden h-full bg-primary transition-[width] duration-700 ease-out-expo lg:block"
              style={{ width: `${progress}%` }}
            />
            <div
              className="w-full bg-primary transition-[height] duration-700 ease-out-expo lg:hidden"
              style={{ height: `${progress}%` }}
            />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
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
                    className="group grid w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)] gap-6 text-left focus-visible:outline-hidden lg:block"
                  >
                    <span
                      className={cn(
                        "flex size-10 items-center justify-center border font-display text-sm font-semibold transition-colors duration-500 group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2",
                        reached
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-surface text-muted-foreground",
                      )}
                    >
                      0{index + 1}
                    </span>
                    <span className="block lg:mt-8 lg:pr-4">
                      <span
                        className={cn(
                          "block font-display text-2xl font-semibold tracking-tight transition-colors duration-500 lg:text-3xl",
                          index === active ? "text-brand" : "text-foreground",
                        )}
                      >
                        {step.title}
                      </span>
                      <span className="mt-3 block leading-relaxed text-muted-foreground">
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
      <p className="mt-3 font-display text-[1.75rem] leading-none font-semibold tracking-tight whitespace-nowrap xl:text-4xl">
        {main ?? "On request"}
      </p>
      {ugx && usd && <p className="mt-3 text-lg text-muted-foreground">or from {usd}</p>}
      <p className="mt-4 leading-relaxed text-muted-foreground">
        {main ? price.note : "Tell us what you need and we'll send a quotation for your project."}
      </p>
    </div>
  );
}

export function PricingSection() {
  const cards = [
    { title: "Website Design", price: pricing.websites, hash: "websites" },
    { title: "Professional Business Email", price: pricing.email, hash: "business-email" },
  ];
  return (
    <section id="pricing" className="bg-background">
      <div className="shell py-24 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-16">
          <div>
            <SectionHeading
              label="Pricing"
              title="A professional digital presence is an investment."
              intro="Every project is different, so we show starting prices rather than fixed packages. Your final price depends on your project requirements, and we'll confirm it in a custom quotation before any work begins."
            />
            <Reveal delay={120} className="mt-10">
              <ArrowButton to="/contact">Request a Quote</ArrowButton>
            </Reveal>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {cards.map((card, index) => (
              <Reveal key={card.title} delay={index * 120}>
                <article className="flex h-full flex-col border border-border bg-card p-8 transition-[border-color,box-shadow] duration-500 hover:border-primary hover:shadow-lift">
                  <h3 className="min-h-14 font-display text-xl font-semibold tracking-tight">{card.title}</h3>
                  <div className="mt-10 border-t border-border pt-8">
                    <PriceTag price={card.price} />
                  </div>
                  <div className="mt-auto pt-10">
                    <ArrowButton to="/what-we-do" hash={card.hash} variant="outline" size="lg" className="h-12 px-5">
                      What's included
                    </ArrowButton>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
