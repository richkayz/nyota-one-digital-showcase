import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

/** Button-styled link to a page of the site, with an arrow that nudges on hover. */
export function ArrowButton({
  to,
  hash,
  children,
  variant,
  size = "xl",
  className,
}: {
  to: NonNullable<LinkProps["to"]>;
  hash?: string;
  children: ReactNode;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
}) {
  return (
    <Button asChild size={size} {...(variant ? { variant } : {})} className={className}>
      <Link to={to} {...(hash ? { hash } : {})}>
        {children}
        <ArrowRight className="transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-1" />
      </Link>
    </Button>
  );
}

export function SectionHeading({
  label,
  title,
  intro,
  className,
}: {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-4xl", className)}>
      <p className="eyebrow text-brand">{label}</p>
      <h2 className="mt-5 font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {intro && (
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
      )}
    </Reveal>
  );
}

/** Dark opening band used at the top of every page except the home page. */
export function PageHero({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="dark relative overflow-hidden bg-background text-foreground">
      <div aria-hidden="true" className="grid-lines absolute inset-0" />
      <div className="shell relative pt-40 pb-20 lg:pt-52 lg:pb-28">
        <p className="eyebrow rise text-brand">{label}</p>
        <h1
          className="rise mt-6 max-w-5xl font-display text-5xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-7xl lg:text-8xl"
          style={{ "--rise-delay": "80ms" } as CSSProperties}
        >
          {title}
        </h1>
        {intro && (
          <p
            className="rise mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
            style={{ "--rise-delay": "200ms" } as CSSProperties}
          >
            {intro}
          </p>
        )}
        {children && (
          <div className="rise mt-10" style={{ "--rise-delay": "300ms" } as CSSProperties}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

export function CtaBand({
  title = "Have something ambitious in mind? Let's build it.",
  button = "Start Your Project",
}: {
  title?: string;
  button?: string;
}) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="shell flex flex-col gap-10 py-20 lg:flex-row lg:items-end lg:justify-between lg:py-28">
        <Reveal>
          <h2 className="max-w-4xl font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={120} className="shrink-0">
          <Button
            asChild
            size="xl"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
          >
            <Link to="/contact">
              {button}
              <ArrowRight className="transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-1" />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
