/** Confirmed website prices; recurring inbox charges are never part of project totals. */
export const packages = [
  {
    id: "LAUNCH",
    price: 120_000,
    purpose: "A confident first impression.",
    description:
      "A static business website for a professional presence, with content that rarely changes.",
    includedEmails: 1,
    benefits: [
      "Static business website",
      "One custom business email address",
      "Generic domain included",
    ],
    label: "Your first step online",
  },
  {
    id: "GROWTH",
    price: 250_000,
    purpose: "More possibility. More momentum.",
    description:
      "A dynamic website for occasionally changing content, travel agencies, growing businesses and e-commerce startups.",
    includedEmails: 3,
    benefits: [
      "Dynamic website",
      "Three custom business email addresses",
      "Generic domain included",
    ],
    label: "Room to grow",
  },
  {
    id: "BESPOKE",
    price: 400_000,
    purpose: "Built around your ambition.",
    description:
      "Custom development for blogs, advanced websites and larger projects. Your requirements shape the final quotation.",
    includedEmails: 0,
    benefits: [
      "Individually assessed requirements",
      "Scope-led custom development",
      "Domain and email quoted separately",
    ],
    label: "Beyond the ordinary",
  },
] as const;
export type PackageId = (typeof packages)[number]["id"];
export type DomainType = "Generic domain" | "Uganda domain";
export const domainAddition = 150_000;
export const inboxRates = { standard: 50_000, bulk: 30_000, threshold: 50 };
export const paymentTerms = { depositPercent: 50, balancePercent: 50 };
export function getPackage(id: PackageId) {
  return packages.find((item) => item.id === id)!;
}
export function calculateQuotation(id: PackageId, domain: DomainType, additional: number) {
  const selected = getPackage(id);
  const count = Number.isSafeInteger(additional) && additional >= 0 ? additional : 0;
  const totalAccounts = selected.includedEmails + count;
  const rate = totalAccounts >= inboxRates.threshold ? inboxRates.bulk : inboxRates.standard;
  const domainCost = domain === "Uganda domain" ? domainAddition : 0;
  return {
    selected,
    additional: count,
    totalAccounts,
    rate,
    domainCost,
    projectTotal: selected.price + domainCost,
    annualRenewal: selected.price,
    deposit: ((selected.price + domainCost) * paymentTerms.depositPercent) / 100,
    balance: ((selected.price + domainCost) * paymentTerms.balancePercent) / 100,
    annualEmails: count * rate,
  };
}
export const ugx = (amount: number) => `UGX ${amount.toLocaleString("en-UG")}`;
