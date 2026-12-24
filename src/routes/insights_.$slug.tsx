import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { insights, type Insight } from "@/config/insights";
import { seoHead } from "@/config/seo";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { CtaBand } from "@/components/site/Bits";
export const Route = createFileRoute("/insights_/$slug")({
  loader: ({ params }) => {
    const article = insights.find((item) => item.slug === params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) =>
    loaderData
      ? seoHead(
          `/insights/${loaderData.slug}`,
          `${loaderData.title} | NyotaOne`,
          loaderData.description,
          {
            article: true,
            breadcrumbs: [
              { name: "Home", path: "/" },
              { name: "Insights", path: "/insights" },
              { name: loaderData.title, path: `/insights/${loaderData.slug}` },
            ],
          },
        )
      : { meta: [{ title: "Guide not found | NyotaOne" }, { name: "robots", content: "noindex" }] },
  component: InsightPage,
  notFoundComponent: () => (
    <div className="shell py-40">
      <h1 className="display text-5xl">Guide not found.</h1>
      <Link to="/insights" className="mt-6 inline-block underline">
        Explore Insights
      </Link>
    </div>
  ),
});
export function InsightContent({ article }: { article: Insight }) {
  return (
    <>
      <Breadcrumbs current={article.title} insights />
      <article className="shell pt-12 pb-20">
        <header className="max-w-4xl">
          <p className="eyebrow text-brand">{article.category} / By NyotaOne</p>
          <h1 className="display mt-6 text-4xl sm:text-6xl lg:text-7xl">{article.title}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {article.description}
          </p>
        </header>
        <div className="mt-14 max-w-3xl space-y-12">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="display text-3xl sm:text-4xl">{section.heading}</h2>
              <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {section.checklist && (
                  <ul className="list-disc space-y-2 pl-5">
                    {section.checklist.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
          <nav aria-label="Explore services and next steps" className="border-t border-border pt-8">
            <h2 className="display text-3xl">Turn the guide into your next step.</h2>
            <ul className="mt-5 space-y-3 font-semibold text-brand">
              <li>
                <Link to="/website-design" className="underline underline-offset-4">
                  Explore website design in Uganda
                </Link>
              </li>
              <li>
                <Link to="/business-email" className="underline underline-offset-4">
                  Get professional business email
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="underline underline-offset-4">
                  Calculate your website quotation
                </Link>
              </li>
              <li>
                <Link to="/contact" className="underline underline-offset-4">
                  Contact NyotaOne
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </article>
      <CtaBand />
    </>
  );
}
function InsightPage() {
  const article = Route.useLoaderData();
  return <InsightContent article={article} />;
}
