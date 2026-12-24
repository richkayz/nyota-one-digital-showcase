import logo from "@/assets/nyotaone-logo.png.asset.json";
import corporate from "@/assets/concept-corporate.jpg.asset.json";
import { contact } from "./site";

export const canonicalOrigin = "https://nyotaone.com";
export const googleBusinessProfileUrl: string | null = "https://share.google/R50Av3Trptwt4FT9a";
export const organizationId = `${canonicalOrigin}/#organization`;
export const websiteId = `${canonicalOrigin}/#website`;
export const absoluteUrl = (path: string) => new URL(path, canonicalOrigin).href;
export const publicPages = [
  "/",
  "/what-we-do",
  "/website-design",
  "/business-email",
  "/our-work",
  "/about",
  "/pricing",
  "/contact",
  "/insights",
  "/privacy",
] as const;

export function seoHead(
  path: string,
  title: string,
  description: string,
  options: {
    service?: string;
    article?: boolean;
    image?: string;
    breadcrumbs?: { name: string; path: string }[];
  } = {},
) {
  const url = absoluteUrl(path);
  const image = options.image ? absoluteUrl(options.image) : undefined;
  const graph: Record<string, unknown>[] = [
    {
      "@type": options.article ? "Article" : "WebPage",
      "@id": `${url}#page`,
      url,
      name: title,
      ...(options.article
        ? {
            headline: title,
            author: { "@id": organizationId },
            publisher: { "@id": organizationId },
          }
        : {}),
      description,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      about: { "@id": organizationId },
      ...(image ? { image } : {}),
    },
  ];
  if (options.service)
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: options.service,
      serviceType: options.service,
      provider: { "@id": organizationId },
      url,
      description,
    });
  if (options.breadcrumbs)
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumbs`,
      itemListElement: options.breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path),
      })),
    });
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: options.article ? "article" : "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: "en_UG" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
            { property: "og:image:alt", content: "NyotaOne corporate website concept photography" },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
          /</g,
          "\\u003c",
        ),
      },
    ],
  };
}
export const corporateShareImage = corporate.url;
export const businessIdentity = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "NyotaOne",
      url: canonicalOrigin,
      logo: absoluteUrl(logo.url),
      email: contact.email,
      telephone: contact.whatsapp,
      description:
        "Website design and development and professional business email for Ugandan businesses.",
      ...(googleBusinessProfileUrl ? { sameAs: [googleBusinessProfileUrl] } : {}),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: canonicalOrigin,
      name: "NyotaOne",
      inLanguage: "en",
      publisher: { "@id": organizationId },
    },
  ],
};
