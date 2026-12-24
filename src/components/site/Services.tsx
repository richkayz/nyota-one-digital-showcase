import { Check, Globe, Mail } from "lucide-react";

import { emailExamples, emailServices, websiteServices } from "@/config/site";
import { cn } from "@/lib/utils";

import { ArrowButton, SectionHeading } from "./Bits";
import { Reveal } from "./Reveal";

export const websiteDescription =
  "Your website should do more than exist. It should communicate your value, build trust and turn visitors into customers.";
export const emailDescription =
  "Give your business a professional identity with branded email addresses that make every communication count.";

export function IncludedList({ items, columns }: { items: string[]; columns?: boolean }) {
  return (
    <ul className={cn("grid gap-x-8 gap-y-3", columns && "sm:grid-cols-2")}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-[15px] leading-snug">
          <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function EmailExamples({ className }: { className?: string }) {
  return (
    <ul aria-label="Example business email addresses" className={cn("grid gap-2", className)}>
      {emailExamples.map((name) => (
        <li
          key={name}
          className="flex items-center gap-3 border border-border bg-background px-4 py-3 font-mono text-sm transition-colors duration-300 hover:border-brand"
        >
          <Mail className="size-4 shrink-0 text-brand" aria-hidden="true" />
          <span className="min-w-0 truncate">
            <span className="font-semibold">{name}</span>
            <span className="text-muted-foreground">@yourbusiness.com</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function ServicesSection() {
  return (
    <section className="bg-background">
      <div className="shell py-24 lg:py-36">
        <SectionHeading
          label="What we do"
          title="Two essential services. One powerful digital partner."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="group relative flex h-full flex-col overflow-hidden border border-border bg-card p-8 transition-[border-color,box-shadow,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-primary hover:shadow-lift sm:p-12">
              <span
                aria-hidden="true"
                className="absolute -top-6 right-6 font-display text-[9rem] leading-none font-bold text-foreground/5 transition-transform duration-700 ease-out-expo group-hover:-translate-x-3 group-hover:text-primary/10"
              >
                01
              </span>
              <Globe className="size-8 text-brand" aria-hidden="true" />
              <h3 className="mt-8 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Website Design &amp; Development
              </h3>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                {websiteDescription}
              </p>
              <div className="mt-10 border-t border-border pt-8">
                <IncludedList items={websiteServices} columns />
              </div>
              <div className="mt-auto pt-12">
                <ArrowButton to="/what-we-do" hash="websites">
                  Explore Website Services
                </ArrowButton>
              </div>
            </article>
          </Reveal>

          <Reveal delay={120}>
            <article className="dark group relative flex h-full flex-col overflow-hidden border border-border bg-background p-8 text-foreground transition-[border-color,box-shadow,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-brand hover:shadow-lift sm:p-12">
              <span
                aria-hidden="true"
                className="absolute -top-6 right-6 font-display text-[9rem] leading-none font-bold text-foreground/5 transition-transform duration-700 ease-out-expo group-hover:-translate-x-3 group-hover:text-brand/15"
              >
                02
              </span>
              <Mail className="size-8 text-brand" aria-hidden="true" />
              <h3 className="mt-8 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Professional Business Email
              </h3>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                {emailDescription}
              </p>
              <EmailExamples className="mt-10" />
              <div className="mt-8 border-t border-border pt-8">
                <IncludedList items={emailServices} columns />
              </div>
              <div className="mt-auto pt-12">
                <ArrowButton to="/what-we-do" hash="business-email">
                  Explore Business Email
                </ArrowButton>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
