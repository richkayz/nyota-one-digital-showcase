/**
 * Central configuration for NyotaOne's public details.
 * Prices and contact details are edited here and nowhere else.
 */

export type Price = {
  /** Confirmed starting price in Ugandan shillings, or null while unconfirmed. */
  ugx: number | null;
  /** Optional starting price in US dollars for international visitors. */
  usd: number | null;
  /** What the starting price covers. */
  note: string;
  /** Billing period only when explicitly confirmed by the owner. */
  billingLabel?: string;
};

export const pricing: { websites: Price; email: Price } = {
  websites: {
    ugx: 120_000,
    usd: null,
    billingLabel: "per year",
    note: "Annual starter package: website design included free, Home, Contact and About pages, WhatsApp contact, a .com, .org or .info domain and one custom email address. UGX 120,000 every year, or UGX 250,000 every year with a Uganda domain. No advanced features included.",
  },
  email: {
    ugx: 100_000,
    usd: null,
    note: "For the first 3 email addresses, without a website.",
  },
};

export const contact = {
  whatsapp: "+256752819714",
  email: "support@nyotaone.com",
  whatsappMessage: "Hello NyotaOne, I'd like to discuss a project.",
};

export const whatsappUrl = `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(contact.whatsappMessage)}`;

export const brand = {
  name: "NyotaOne",
  tagline: "Digital presence. Built differently.",
  statement: "Thoughtfully designed. Professionally built.",
};

/** Social profiles. Add the address when a profile exists; entries without one are shown as text only. */
export const socials: { label: string; href: string | null }[] = [
  { label: "LinkedIn", href: null },
  { label: "Instagram", href: null },
  { label: "X", href: null },
  { label: "Facebook", href: null },
];

export const websiteServices = [
  "Business websites",
  "Corporate websites",
  "School websites",
  "NGO and organisation websites",
  "Personal portfolio websites",
  "E-commerce websites",
  "Custom web applications",
  "Website redesigns",
];

export const emailServices = [
  "Custom email addresses",
  "Business mailbox setup",
  "Team email accounts",
  "Email configuration",
  "Migration and technical support",
];

export const emailExamples = ["hello", "info", "accounts", "firstname"];

export const audiences = [
  "Small and medium-sized businesses",
  "Schools and educational institutions",
  "NGOs and non-profit organisations",
  "Corporate organisations",
  "Professionals and consultants",
  "Celebrities and personal brands",
  "Sports teams and clubs",
  "SACCOs, associations and community groups",
  "Startups and entrepreneurs",
];

export const values = [
  {
    title: "Designed with purpose",
    text: "Every design decision supports your brand and business goals.",
  },
  {
    title: "Built around your needs",
    text: "No unnecessary complexity. Every project is shaped around the client.",
  },
  {
    title: "Professional by default",
    text: "Clean design, strong performance, responsive layouts and attention to detail.",
  },
  {
    title: "Support beyond launch",
    text: "We remain available to help your digital presence grow.",
  },
];

export const processSteps = [
  { title: "Discover", text: "We understand your business, goals and audience." },
  { title: "Design", text: "We develop the visual direction and website experience." },
  { title: "Build", text: "We develop and refine the website." },
  { title: "Launch", text: "We test, optimise and publish your project." },
  { title: "Support", text: "We help you maintain and improve your digital presence." },
];
