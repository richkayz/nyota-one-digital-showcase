import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";

import { PageHero } from "@/components/site/Bits";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Reveal } from "@/components/site/Reveal";
import { contact, whatsappUrl } from "@/config/site";

const title = "Contact NyotaOne — Start your project";
const description =
  "Have something ambitious in mind? Tell NyotaOne about your website or business email project, or reach us on WhatsApp and email.";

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
  "group flex items-center gap-5 border border-border bg-card p-6 transition-[border-color,box-shadow] duration-500 hover:border-primary hover:shadow-lift";

function Contact() {
  return (
    <>
      <PageHero
        label="Contact"
        title="Have something ambitious in mind? Let's build it."
        intro="Tell us about your project and we'll come back to you with next steps and a quotation."
      />

      <section className="bg-surface">
        <div className="shell grid gap-14 py-20 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-20 lg:py-28">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight">Project enquiry</h2>
            <p className="mt-3 text-muted-foreground">
              Fields marked optional can be left empty. Everything else helps us prepare a useful
              reply.
            </p>
            <div className="mt-10">
              <EnquiryForm />
            </div>
          </div>

          <Reveal className="lg:pt-2">
            <aside aria-label="Other ways to reach us" className="space-y-4 lg:sticky lg:top-28">
              <h2 className="font-display text-3xl font-semibold tracking-tight">
                Prefer to talk?
              </h2>
              <p className="pb-4 text-muted-foreground">
                Message us directly and we'll pick up the conversation there.
              </p>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className={channel}>
                <MessageCircle className="size-7 shrink-0 text-brand" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-lg font-semibold">
                    Chat on WhatsApp
                  </span>
                  <span className="block truncate text-sm text-muted-foreground">
                    {contact.whatsapp}
                  </span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href={`mailto:${contact.email}`} className={channel}>
                <Mail className="size-7 shrink-0 text-brand" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-lg font-semibold">Email us</span>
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
