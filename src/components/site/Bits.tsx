import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { whatsappUrl } from "@/config/site";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { Constellation, Star } from "./Stars";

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

/** Small uppercase label led by the brand's star. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow flex items-center gap-2.5 text-brand", className)}>
      <Star className="size-3 shrink-0 text-gold" />
      {children}
    </p>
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
      <Eyebrow>{label}</Eyebrow>
      <h2 className="display mt-5 text-[2.6rem] text-balance sm:text-6xl lg:text-7xl">{title}</h2>
      {intro && (
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
      )}
    </Reveal>
  );
}

/** Opening of every page except the home page. */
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
    <section className="relative overflow-hidden bg-background">
      <div aria-hidden="true" className="halo absolute inset-0" />
      <Constellation className="pointer-events-none absolute top-20 -right-24 w-[26rem] text-gold sm:right-0 lg:top-28 lg:w-[34rem]" />
      <div className="shell relative pt-32 pb-14 lg:pt-52 lg:pb-24">
        <Eyebrow className="rise">{label}</Eyebrow>
        <h1
          className="display rise mt-6 max-w-5xl text-[3.1rem] text-balance sm:text-7xl lg:text-[6.5rem]"
          style={{ "--rise-delay": "80ms" } as CSSProperties}
        >
          {title}
        </h1>
        {intro && (
          <p
            className="rise mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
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

/** Closing invitation: a navy panel set into the page, with the two ways to get in touch. */
export function CtaBand({
  title = (
    <>
      Have something ambitious in mind? <em>Let's build it.</em>
    </>
  ),
  button = "Start Your Project",
}: {
  title?: ReactNode;
  button?: string;
}) {
  return (
    <section className="bg-background px-3 pt-4 pb-16 sm:px-5 lg:pb-24">
      <Reveal>
        <div className="dark relative mx-auto max-w-[96rem] overflow-hidden rounded-[2rem] bg-background text-foreground lg:rounded-[3rem]">
          <div aria-hidden="true" className="halo absolute inset-0 opacity-60" />
          <Constellation className="pointer-events-none absolute -right-10 bottom-0 w-[24rem] text-gold/60 lg:top-10 lg:right-10 lg:bottom-auto lg:w-[32rem]" />
          <div className="shell relative py-16 lg:py-28">
            <h2 className="display max-w-4xl text-[2.6rem] text-balance sm:text-6xl lg:text-7xl">
              {title}
            </h2>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ArrowButton to="/contact">{button}</ArrowButton>
              <Button asChild size="xl" variant="outline">
                <a href={whatsappUrl} target="_blank" rel="noreferrer">
                  <MessageCircle aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
