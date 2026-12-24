import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuotationBuilder } from "@/components/site/QuotationBuilder";

const generate = () =>
  fireEvent.click(screen.getByRole("button", { name: "Generate my quotation" }));
const result = () => screen.getByRole("region", { name: "Your quotation draft" });

describe("Visitors can create a detailed quotation from a few selections without contacting NyotaOne", () => {
  it("A visitor selecting the standard website sees all confirmed package inclusions", () => {
    render(<QuotationBuilder />);
    generate();
    expect(result()).toHaveTextContent("3 pages: Home, Contact, About");
    expect(result()).toHaveTextContent("Domain name");
    expect(result()).toHaveTextContent("One custom email address");
    expect(result()).toHaveTextContent("Confirmed package price");
    expect(result()).toHaveTextContent("UGX 120,000");
    expect(result()).toHaveTextContent(
      "Registration period and renewal prices are awaiting confirmation",
    );
    expect(result()).toHaveTextContent("WhatsApp contact");
    expect(result()).toHaveTextContent("no advanced features");
    expect(screen.queryByRole("checkbox", { name: "Online payments" })).not.toBeInTheDocument();
  });
  it("A visitor gets a website scope summary without providing contact information", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("radio", { name: "Custom website" }));
    fireEvent.click(screen.getByRole("radio", { name: "3 pages: Home, Contact, About" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Contact form" }));
    generate();
    expect(result()).toHaveTextContent("Custom website");
    expect(result()).toHaveTextContent("3 pages: Home, Contact, About");
    expect(result()).toHaveTextContent("Contact form");
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });

  it("A visitor gets an email-only quotation without website selections", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("radio", { name: "Professional Business Email" }));
    fireEvent.click(screen.getByRole("radio", { name: "2 email addresses" }));
    generate();
    expect(result()).toHaveTextContent("2 email addresses");
    expect(result()).toHaveTextContent("Without a website");
    expect(result()).not.toHaveTextContent("Basic online presence");
    expect(screen.queryByRole("group", { name: "Website type" })).not.toBeInTheDocument();
  });

  it("A visitor changing selections must regenerate the quotation so the old scope is not actionable", () => {
    render(<QuotationBuilder />);
    generate();
    fireEvent.click(screen.getByRole("radio", { name: "Uganda domain" }));
    expect(screen.queryByRole("region", { name: "Your quotation draft" })).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Continue with this scope" }),
    ).not.toBeInTheDocument();
    generate();
    expect(result()).toHaveTextContent("Uganda domain");
    expect(result()).toHaveTextContent("UGX 250,000");
  });

  it("A visitor can open WhatsApp with the selected quotation details", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("radio", { name: "Custom website" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Photo gallery" }));
    generate();
    const link = within(result()).getByRole("link", { name: "Continue with this scope" });
    const url = new URL(link.getAttribute("href") ?? "");
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/256752819714");
    expect(url.searchParams.get("text")).toContain("Photo gallery");
    expect(url.searchParams.get("text")).toContain("UGX 120,000");
  });

  it("A visitor can open an email with the quotation details rather than an empty message", () => {
    render(<QuotationBuilder />);
    generate();
    const href =
      within(result()).getByRole("link", { name: "Continue by email" }).getAttribute("href") ?? "";
    expect(href).toContain("mailto:support@nyotaone.com?");
    expect(decodeURIComponent(href)).toContain("Basic online presence");
    expect(decodeURIComponent(href)).toContain("Exact total unavailable");
  });
});
