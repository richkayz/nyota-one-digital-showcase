import { seoHead, corporateShareImage } from "@/config/seo";
import { createFileRoute } from "@tanstack/react-router";

import { QuotationBuilder } from "@/components/site/QuotationBuilder";
import { CustomerNextSteps } from "@/components/site/CustomerGuidance";

const title = "Website Design Prices in Uganda | NyotaOne Packages";
const description =
  "Compare LAUNCH, GROWTH and BESPOKE website packages in Uganda. Calculate your quotation, annual renewal and extra email charges separately.";

export const Route = createFileRoute("/pricing")({
  head: () => seoHead("/pricing", title, description),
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
