import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";

import { PageHero } from "@/components/site/Bits";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { QuotationBuilder } from "@/components/site/QuotationBuilder";
import { Reveal } from "@/components/site/Reveal";
import { contact, whatsappUrl } from "@/config/site";

const title = "Contact NyotaOne — Start your project";
const description =
  "Generate an instant quotation for a basic three-page website with a global or Uganda domain, or get a draft for custom website and business email projects.";

export const Route = createFileRoute("/contact")({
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
  component: Contact,
});

const channel =
  "group flex min-h-20 items-center gap-4 rounded-2xl border border-border bg-background/60 p-4 transition-[border-color,background-color] duration-500 hover:border-brand hover:bg-card sm:p-5";
const channelIcon =
  "grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground";

function Contact() {
  return (
    <>
      <PageHero
        label="Contact"
        title={
          <>
            Have something ambitious in mind? <em>Let's build it.</em>
          </>
        }
        intro="Get your starter quotation in a few clicks. No message or call needed — or tell us more using the enquiry form below."
      />

      <QuotationBuilder />

      <section className="bg-background pt-16">
        <div className="shell grid gap-8 pb-20 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-10 lg:pb-28">
          <div className="-mx-2 rounded-[2rem] bg-card p-6 shadow-lift sm:mx-0 sm:p-10 lg:rounded-[2.5rem] lg:p-14">
            <h2 className="display text-4xl sm:text-5xl">Project enquiry</h2>
            <p className="mt-3 text-muted-foreground">
              Fields marked optional can be left empty.
            </p>
            <div className="mt-9">
              <EnquiryForm />
            </div>
          </div>

          <Reveal className="order-first lg:order-none">
            <aside
              aria-label="Other ways to reach us"
              className="dark space-y-3 rounded-[2rem] bg-background p-6 text-foreground sm:p-10 lg:sticky lg:top-28 lg:rounded-[2.5rem]"
            >
              <h2 className="display text-4xl sm:text-5xl">
                Prefer <em>to talk?</em>
              </h2>
              <p className="pb-3 text-muted-foreground">
                Message us directly and we'll pick up the conversation there.
              </p>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className={channel}>
                <span className={channelIcon}>
                  <MessageCircle className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold">Chat on WhatsApp</span>
                  <span className="block truncate text-sm text-muted-foreground">
                    {contact.whatsapp}
                  </span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href={`mailto:${contact.email}`} className={channel}>
                <span className={channelIcon}>
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold">Email us</span>
                  <span className="block truncate text-sm text-muted-foreground">
                    {contact.email}
                  </span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}
