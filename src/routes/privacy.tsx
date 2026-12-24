import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Bits";
import { contact } from "@/config/site";
import { seoHead } from "@/config/seo";
export const Route = createFileRoute("/privacy")({
  head: () =>
    seoHead(
      "/privacy",
      "Privacy and Cookie Choices | NyotaOne",
      "Learn how NyotaOne uses enquiry details, analytics and privacy choices, and how to contact us about your information.",
    ),
  component: Privacy,
});
function Privacy() {
  return (
    <>
      <PageHero
        label="Privacy information"
        title={
          <>
            Your information. <em>Your choices.</em>
          </>
        }
      />
      <div className="shell max-w-4xl space-y-10 pb-36">
        <section>
          <h2 className="display text-3xl">Project enquiries</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            When you send an enquiry, we store the contact and project details you provide in
            Lovable Cloud so we can respond and discuss your request. Quotation selections and an
            optional project brief become part of that enquiry. Do not include passwords, payment
            credentials or confidential records. Contact {contact.email} with questions about your
            information or a request to correct or remove it.
          </p>
        </section>
        <section>
          <h2 className="display text-3xl">Visits and optional analytics</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            The website counts visits and measures site performance. Optional analytics helps us
            understand clicks, package choices and quotation journeys. Google Analytics can use
            analytics cookies when enabled by your privacy choice or the applicable regional
            defaults. Our custom events do not include enquiry text, names, email addresses or
            quotation messages. Google tracking is disabled on Contact and on pages with query
            parameters to protect the information carried in your enquiry.
          </p>
        </section>
        <section>
          <h2 className="display text-3xl">Change your choice</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Open Cookie settings at any time. Rejecting analytics keeps optional Google tracking
            off; necessary hosting and stored privacy choices remain available. Your browser’s
            Global Privacy Control signal overrides acceptance. Privacy choices are stored on your
            device; an acceptance lasts up to one year and a refusal is reconsidered after 183 days
            without automatically granting permission.
          </p>
          <button
            type="button"
            className="mt-5 min-h-11 font-semibold text-brand underline underline-offset-4"
            onClick={() => window.dispatchEvent(new Event("nyota-cookie-settings"))}
          >
            Cookie settings
          </button>
        </section>
        <section>
          <h2 className="display text-3xl">External contact services</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            WhatsApp, email and the Google business profile open external services. If you continue
            there, your message is handled by the service you choose. Review its own privacy
            information before sharing sensitive details. This page describes the current website’s
            behaviour; it is not a claim of compliance with every privacy law.
          </p>
        </section>
      </div>
    </>
  );
}
