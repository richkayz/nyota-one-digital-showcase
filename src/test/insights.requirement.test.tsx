import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { InsightsContent, InsightContent } from "@/components/site/Insights";
import { insights } from "@/config/insights";
vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    params,
    children,
    ...rest
  }: {
    to: string;
    params?: { slug: string };
    children: React.ReactNode;
  }) => (
    <a href={params ? to.replace("$slug", params.slug) : to} {...rest}>
      {children}
    </a>
  ),
}));
vi.mock("@/components/site/Reveal", () => ({
  Reveal: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));
describe("Visitors can read useful website and email guides and take the next step", () => {
  it("A visitor can open all ten guides from Insights", () => {
    render(<InsightsContent />);
    for (const article of insights)
      expect(screen.getByRole("link", { name: article.title })).toHaveAttribute(
        "href",
        `/insights/${article.slug}`,
      );
  });
  for (const article of insights)
    it(`A visitor reading ${article.title} can explore services, calculate a quote and contact NyotaOne`, () => {
      render(<InsightContent article={article} />);
      expect(screen.getByRole("heading", { level: 1, name: article.title })).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Explore website design in Uganda" }),
      ).toHaveAttribute("href", "/website-design");
      expect(screen.getByRole("link", { name: "Get professional business email" })).toHaveAttribute(
        "href",
        "/business-email",
      );
      expect(
        screen.getByRole("link", { name: "Calculate your website quotation" }),
      ).toHaveAttribute("href", "/pricing");
      expect(screen.getByRole("link", { name: "Contact NyotaOne" })).toHaveAttribute(
        "href",
        "/contact",
      );
    });
});
