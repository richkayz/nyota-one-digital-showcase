import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, CtaBand } from "@/components/site/Bits";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { insights } from "@/config/insights";
import { seoHead } from "@/config/seo";
export const Route = createFileRoute("/insights")({
  head: () =>
    seoHead(
      "/insights",
      "Website and Business Email Guides for Uganda | NyotaOne",
      "Practical guides to website costs in Uganda, choosing your scope, business email, mobile usability and preparing a better project brief.",
      {
        breadcrumbs: [
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
        ],
      },
    ),
  component: Insights,
});
export function InsightsContent() {
  return (
    <>
      <Breadcrumbs current="Insights" />
      <PageHero
        label="Insights / Better decisions"
        title={
          <>
            Clarity before <em>your next chapter.</em>
          </>
        }
        intro="Practical guides for Ugandan business owners choosing a website, planning their budget and building a professional digital presence."
      />
      <section className="shell pb-20">
        <h2 className="sr-only">Website and email guides</h2>
        <ol className="border-t border-border">
          {insights.map((article, index) => (
            <li
              key={article.slug}
              className="grid gap-5 border-b border-border py-8 sm:grid-cols-[4rem_minmax(0,1fr)] lg:py-10"
            >
              <span className="display text-3xl text-brand" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="eyebrow text-brand">{article.category}</p>
                <h3 className="display mt-3 text-3xl sm:text-4xl">
                  <Link
                    to="/insights/$slug"
                    params={{ slug: article.slug }}
                    className="transition-colors hover:text-brand"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
                  {article.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <CtaBand button="Explore Website Packages" />
    </>
  );
}
function Insights() {
  return <InsightsContent />;
}
