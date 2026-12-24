import { InsightsContent } from "@/components/site/Insights";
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

function Insights() {
  return <InsightsContent />;
}
