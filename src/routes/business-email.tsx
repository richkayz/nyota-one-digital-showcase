import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, CtaBand } from "@/components/site/Bits";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { ServiceChapters } from "@/components/site/Services";
import { seoHead } from "@/config/seo";
import { contact, pricing } from "@/config/site";
import { ugx, inboxRates } from "@/config/quotations";
export const Route = createFileRoute("/business-email")({
  head: () =>
    seoHead(
      "/business-email",
      "Professional Business Email in Uganda | NyotaOne",
      "Build your business identity with custom-domain email addresses. Explore NyotaOne’s standalone email offer and included website-package inboxes.",
      {
        service: "Professional business email",
        breadcrumbs: [
          { name: "Home", path: "/" },
          { name: "Business email", path: "/business-email" },
        ],
      },
    ),
  component: BusinessEmail,
});
function BusinessEmail() {
  return (
    <>
      <Breadcrumbs current="Business email" />
      <PageHero
        label="Business email / Uganda"
        title={
          <>
            Every conversation. <em>Your business name.</em>
          </>
        }
        intro="Professional business email addresses using your domain, for Ugandan businesses and teams. Choose email on its own or alongside your website."
      />
      <ServiceChapters only="email" />
      <section className="shell pb-20">
        <h2 className="display text-3xl sm:text-5xl">Plan the right addresses.</h2>
        <div className="mt-8 max-w-3xl space-y-5 leading-relaxed text-muted-foreground">
          <p>
            The standalone offer is {ugx(pricing.email.ugx ?? 100_000)} for the first three
            addresses without a website. Confirm billing terms and any additional-account
            requirements before starting; website-package extra-inbox rates do not automatically
            apply to this offer.
          </p>
          <p>
            LAUNCH includes one inbox; GROWTH includes three. Additional website inboxes cost{" "}
            {ugx(inboxRates.standard)} each per year below {inboxRates.threshold} total accounts, or{" "}
            {ugx(inboxRates.bulk)} at {inboxRates.threshold} or more. The threshold includes your
            package allocation; only additional inboxes are charged.
          </p>
          <p>
            Prepare your domain, preferred addresses, device needs and any migration requirements.
            Do not send passwords through an enquiry. Setup and migration requirements are confirmed
            against your scope.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4 font-semibold text-brand">
          <Link
            to="/contact"
            search={{ service: "Professional business email" }}
            className="underline underline-offset-4"
          >
            Get Professional Business Email
          </Link>
          <Link to="/pricing" className="underline underline-offset-4">
            Calculate website and email needs
          </Link>
          <Link
            to="/insights/$slug"
            params={{ slug: "professional-business-email" }}
            className="underline underline-offset-4"
          >
            Read the business email guide
          </Link>
          <a href={`mailto:${contact.email}`} className="underline underline-offset-4">
            Email NyotaOne
          </a>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
