import { createFileRoute } from "@tanstack/react-router";

import { QuotationBuilder } from "@/components/site/QuotationBuilder";

const title = "Pricing — Your instant NyotaOne quotation";
const description =
  "Choose your service, personalise your scope and get a detailed NyotaOne quotation. Annual starter websites from UGX 120,000 with website design included free.";

export const Route = createFileRoute("/pricing")({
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
  component: QuotationBuilder,
});
