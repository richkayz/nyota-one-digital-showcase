import { Check, Mail, ArrowUpRight, Monitor, Smartphone } from "lucide-react";
import { ConceptDesktop } from "@/components/mockups/ConceptSite";
import { BrowserFrame } from "@/components/mockups/Frames";
import { emailExamples, pricing, websiteServices } from "@/config/site";
import { ugx } from "@/config/quotations";
import { ArrowButton, SectionHeading } from "./Bits";
import { pickProject } from "./Hero";
import { Reveal } from "./Reveal";
export const websiteDescription =
  "From a confident first presence to a dynamic, custom-built experience. We create websites with your business and your customers in mind.";
export const emailDescription =
  "Your name belongs in every conversation. Turn a personal inbox into a professional business identity.";
export function ServiceChapters({ detailed }: { detailed?: boolean }) {
  return (
    <>
      {!detailed && (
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
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative bg-surface p-5 pt-8 sm:p-10">
              <div className="mb-7 flex justify-between">
                <p className="eyebrow text-brand">Designed to be experienced</p>
                <Monitor className="size-5 text-brand" />
              </div>
              <div className="-rotate-2">
                <BrowserFrame url={pickProject("meridian").domain}>
                  <ConceptDesktop project={pickProject("meridian")} />
                </BrowserFrame>
              </div>
              <div className="relative mt-6 ml-[15%] w-[85%] rotate-2">
                <BrowserFrame url={pickProject("kikapu").domain}>
                  <ConceptDesktop project={pickProject("kikapu")} />
                </BrowserFrame>
              </div>
              <p className="mt-7 text-xs text-muted-foreground">
                Corporate / Commerce / Custom · Concept demonstrations
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      <section id="business-email" className="dark bg-background text-foreground">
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
            </div>
          </Reveal>
          <Reveal>
            <div className="email-studio border border-border p-5 sm:p-9">
              <div className="flex items-center justify-between border-b border-border pb-5">
                <p className="eyebrow text-brand">Your business / Inbox</p>
                <div className="flex gap-3 text-muted-foreground">
                  <Monitor className="size-4" />
                  <Smartphone className="size-4" />
                </div>
              </div>
              <p className="mt-7 font-mono text-xs text-muted-foreground line-through sm:text-sm">
                yourbusiness2019@freemail.com
              </p>
              <div className="light mt-5 bg-card p-6 text-foreground sm:p-8">
                <div className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-surface text-brand">
                    <Mail className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold">Your Business</p>
                    <p className="mt-1 truncate font-mono text-xs text-muted-foreground">
                      info@yourbusiness.com
                    </p>
                  </div>
                </div>
                <p className="display mt-7 text-3xl">
                  A more professional
                  <br />
                  <em>first impression.</em>
                </p>
                <div className="mt-5 space-y-2">
                  <div className="h-1.5 w-full bg-border" />
                  <div className="h-1.5 w-4/5 bg-border" />
                  <div className="h-1.5 w-3/5 bg-border" />
                </div>
                <div className="mt-7 flex items-center justify-between border-t border-border pt-4">
                  <p className="text-xs text-muted-foreground">Sent with your business identity</p>
                  <ArrowUpRight className="size-5 text-brand" />
                </div>
              </div>
              <div className="mt-5 space-y-2">
                {emailExamples.map((name) => (
                  <div
                    key={name}
                    className="flex items-center justify-between border-b border-border py-3 font-mono text-xs sm:text-sm"
                  >
                    <span>
                      {name}
                      <span className="text-muted-foreground">@yourbusiness.com</span>
                    </span>
                    <Check className="size-4 text-brand" />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
