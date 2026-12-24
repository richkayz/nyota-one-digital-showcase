import { InsightContent } from "@/components/site/Insights";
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

function InsightPage() {
  const article = Route.useLoaderData();
  return <InsightContent article={article} />;
}
