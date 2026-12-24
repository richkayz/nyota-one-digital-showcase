import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuotationBuilder } from "@/components/site/QuotationBuilder";

const generate = () =>
  fireEvent.click(screen.getByRole("button", { name: "Generate my quotation" }));
const result = () => screen.getByRole("region", { name: "Your quotation" });

describe("Visitors can create a detailed quotation from a few selections without contacting NyotaOne", () => {
  it("A visitor clicking the selected website service advances to scope", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("radio", { name: "Website Design & Development" }));
    expect(screen.getByRole("heading", { name: "Make it yours." })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Package option" })).toBeInTheDocument();
  });

  it("A visitor selects a service and moves automatically to the scope step", () => {
    render(<QuotationBuilder />);
    expect(
      screen.getByRole("heading", { name: "What would you like to create?" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("group", { name: "Package option" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Professional Business Email" }));
    expect(screen.getByRole("heading", { name: "Make it yours." })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Team email addresses" })).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Your quotation" })).not.toBeInTheDocument();
  });

  it("A visitor can go back to change service without keeping an actionable old quotation", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    generate();
    fireEvent.click(screen.getByRole("button", { name: "Service" }));
    expect(screen.queryByRole("region", { name: "Your quotation" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Professional Business Email" }));
    generate();
    expect(result()).toHaveTextContent("Professional Business Email");
    expect(result()).not.toHaveTextContent("Annual subscription total");
  });

  it("A visitor returning to scope keeps their package selection", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("radio", { name: "Uganda domain" }));
    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByRole("radio", { name: "Uganda domain" })).toBeChecked();
    generate();
    expect(result()).toHaveTextContent("UGX 250,000");
  });

  it("A visitor gets a yearly starter package with free design and the same subscription every year", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    generate();
    expect(result()).toHaveTextContent("One year of domain registration");
    expect(result()).toHaveTextContent("Website design included free");
    expect(result()).toHaveTextContent("Same subscription every year");
    expect(result()).toHaveTextContent("per year");
    expect(result()).not.toHaveTextContent("Exact total unavailable");
    expect(
      within(result()).getByRole("link", { name: "Proceed with this quotation" }),
    ).toBeInTheDocument();
  });

  it("A visitor can proceed with the Uganda-domain starter quotation and its correct total on WhatsApp", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("radio", { name: "Uganda domain" }));
    generate();
    const href =
      within(result())
        .getByRole("link", { name: "Proceed with this quotation" })
        .getAttribute("href") ?? "";
    const message = new URL(href).searchParams.get("text");
    expect(message).toContain("Annual subscription total: UGX 250,000 per year");
    expect(message).toContain("Same subscription every year");
    expect(message).toContain("One year of domain registration");
    expect(message).toContain("Uganda domain");
    expect(message).not.toContain("Exact total unavailable");
  });

  it("A visitor selecting the standard website sees all confirmed package inclusions", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    generate();
    expect(result()).toHaveTextContent("3 pages: Home, Contact, About");
    expect(result()).toHaveTextContent("Domain name");
    expect(result()).toHaveTextContent("One custom email address");
    expect(result()).toHaveTextContent("Annual subscription total");
    expect(result()).toHaveTextContent("UGX 120,000");
    expect(result()).toHaveTextContent("same package price applies every year");
    expect(result()).toHaveTextContent("WhatsApp contact");
    expect(result()).toHaveTextContent("no advanced features");
    expect(screen.queryByRole("checkbox", { name: "Online payments" })).not.toBeInTheDocument();
  });
  it("A visitor gets a website scope summary without providing contact information", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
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
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    generate();
    fireEvent.click(screen.getByRole("button", { name: "Edit selections" }));
    fireEvent.click(screen.getByRole("radio", { name: "Uganda domain" }));
    expect(screen.queryByRole("region", { name: "Your quotation" })).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Proceed with this quotation" }),
    ).not.toBeInTheDocument();
    generate();
    expect(result()).toHaveTextContent("Uganda domain");
    expect(result()).toHaveTextContent("UGX 250,000");
  });

  it("A visitor can open WhatsApp with the selected quotation details", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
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
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    generate();
    const href =
      within(result()).getByRole("link", { name: "Continue by email" }).getAttribute("href") ?? "";
    expect(href).toContain("mailto:support@nyotaone.com?");
    expect(decodeURIComponent(href)).toContain("Basic online presence");
    expect(decodeURIComponent(href)).toContain("Annual subscription total: UGX 120,000 per year");
  });
});
