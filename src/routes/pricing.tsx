import { createFileRoute } from "@tanstack/react-router";

import { QuotationBuilder } from "@/components/site/QuotationBuilder";
import { CustomerNextSteps } from "@/components/site/CustomerGuidance";

const title = "Pricing — Your instant NyotaOne quotation";
const description =
  "Choose LAUNCH, GROWTH or BESPOKE. Get a detailed website quotation with domain options and annual additional-email charges shown separately.";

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
  component: Pricing,
});

function Pricing() {
  return (
    <>
      <QuotationBuilder />
      <CustomerNextSteps />
    </>
  );
}
