import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, ArrowButton, CtaBand } from "@/components/site/Bits";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { packages, ugx } from "@/config/quotations";
import { seoHead, corporateShareImage } from "@/config/seo";
import { ServiceChapters } from "@/components/site/Services";
export const Route = createFileRoute("/website-design")({
  head: () =>
    seoHead(
      "/website-design",
      "Website Design and Development in Uganda | NyotaOne",
      "Get a professional, mobile-friendly website for your Ugandan business or organisation. Compare static, dynamic and custom NyotaOne website packages.",
      {
        service: "Website design and development",
        image: corporateShareImage,
        breadcrumbs: [
          { name: "Home", path: "/" },
          { name: "Website design", path: "/website-design" },
        ],
      },
    ),
  component: WebsiteDesign,
});
function WebsiteDesign() {
  return (
    <>
      <Breadcrumbs current="Website design" />
      <PageHero
        label="Website design / Uganda"
        title={
          <>
            Your business. <em>A better presence.</em>
          </>
        }
        intro="Website design and development for Ugandan businesses, schools, hospitality brands, travel operators and organisations. Start with what your customers need to do."
      />
      <section className="shell pb-16">
        <h2 className="display text-3xl sm:text-5xl">Choose the scope that fits.</h2>
        <div className="mt-8 border-t border-border">
          {packages.map((item) => (
            <div
              key={item.id}
              className="grid gap-3 border-b border-border py-7 sm:grid-cols-[1fr_2fr]"
            >
              <h3 className="text-xl font-bold">
                {item.id} · {item.id === "BESPOKE" && "From "}
                {ugx(item.price)}
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                {item.description} {item.benefits.join(". ")}.
              </p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">
          Design is included free. Initial costs, yearly package renewal and annual extra-inbox
          charges are separate. Custom features and deadlines are agreed against your requirements,
          not assumed from a package name.
        </p>
        <div className="mt-8">
          <ArrowButton to="/pricing">Get a Website Quote</ArrowButton>
        </div>
        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-brand">
          <Link to="/our-work" className="underline underline-offset-4">
            Explore website concepts
          </Link>
          <Link
            to="/insights/$slug"
            params={{ slug: "website-design-cost-uganda" }}
            className="underline underline-offset-4"
          >
            Understand website costs in Uganda
          </Link>
          <Link to="/contact" className="underline underline-offset-4">
            Discuss your website requirements
          </Link>
        </div>
      </section>
      <ServiceChapters only="websites" detailed />
      <CtaBand button="Explore Website Packages" />
    </>
  );
}
