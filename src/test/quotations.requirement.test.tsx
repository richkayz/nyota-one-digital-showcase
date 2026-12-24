import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { QuotationBuilder } from "@/components/site/QuotationBuilder";
vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    search,
    children,
  }: {
    to: string;
    search?: Record<string, string>;
    children: React.ReactNode;
  }) => <a href={`${to}${search ? `?${new URLSearchParams(search)}` : ""}`}>{children}</a>,
}));
function begin() {
  render(<QuotationBuilder />);
  fireEvent.click(screen.getByRole("radio", { name: "LAUNCH" }));
  fireEvent.click(screen.getByRole("radio", { name: "Uganda domain" }));
}
function finish() {
  fireEvent.click(screen.getByRole("button", { name: "Reveal my quotation" }));
  return screen.getByRole("region", { name: "Your quotation" });
}
describe("Visitors can create a detailed quotation from a few selections without contacting NyotaOne", () => {
  it("A visitor choosing a package automatically moves to the domain step", () => {
    render(<QuotationBuilder />);
    expect(
      screen.getByRole("heading", { name: "Choose your starting point." }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "GROWTH" }));
    expect(screen.getByRole("heading", { name: "Your address on the web." })).toBeInTheDocument();
  });
  it("A visitor choosing a domain automatically moves to team email needs", () => {
    begin();
    expect(screen.getByRole("heading", { name: "Make room for your team." })).toBeInTheDocument();
    expect(screen.getByLabelText("Additional email accounts")).toBeInTheDocument();
  });
  it("A visitor can go back and preserve their previous domain choice", () => {
    begin();
    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByRole("radio", { name: "Uganda domain" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
  });
  it("A visitor editing the quote removes the old quotation actions until they reveal it again", () => {
    begin();
    finish();
    fireEvent.click(screen.getByRole("button", { name: "Edit selections" }));
    expect(screen.queryByRole("region", { name: "Your quotation" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Request This Quote" })).not.toBeInTheDocument();
  });
  it("A visitor can open WhatsApp with the complete quotation including separate annual inbox charges", () => {
    begin();
    fireEvent.change(screen.getByLabelText("Additional email accounts"), {
      target: { value: "2" },
    });
    const result = finish();
    const url = new URL(
      within(result).getByRole("link", { name: "Continue on WhatsApp" }).getAttribute("href") ?? "",
    );
    expect(url.pathname).toBe("/256752819714");
    expect(url.searchParams.get("text")).toContain("One-time project total: UGX 270,000");
    expect(url.searchParams.get("text")).toContain(
      "Additional email charges (annual, separate): UGX 100,000 per year",
    );
    expect(url.searchParams.get("text")).toContain("Included email accounts: 1");
  });
  it("A visitor can email the complete quotation to support@nyotaone.com", () => {
    begin();
    const result = finish();
    const href =
      within(result).getByRole("link", { name: "Send Enquiry by Email" }).getAttribute("href") ??
      "";
    expect(href).toContain("mailto:support@nyotaone.com?");
    expect(decodeURIComponent(href)).toContain("Domain: Uganda domain");
    expect(decodeURIComponent(href)).toContain("One-time project total: UGX 270,000");
  });
  it("A visitor requesting a quote carries their selected scope and amounts into Contact", () => {
    begin();
    const result = finish();
    const url = new URL(
      within(result).getByRole("link", { name: "Request This Quote" }).getAttribute("href") ?? "",
      "http://localhost",
    );
    expect(url.pathname).toBe("/contact");
    expect(url.searchParams.get("quotation")).toContain("Package: LAUNCH");
    expect(url.searchParams.get("quotation")).toContain("One-time project total: UGX 270,000");
    expect(url.searchParams.get("service")).toBe("Website and business email");
  });
  it("A visitor can request the standalone email offer without selecting a website package", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("button", { name: "Only need business email?" }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("button", { name: "Reveal my quotation" }));
    const result = screen.getByRole("region", { name: "Your quotation" });
    expect(result).toHaveTextContent("UGX 100,000");
    expect(result).toHaveTextContent("First 3 email addresses, without a website");
    expect(result).not.toHaveTextContent("One-time project total");
  });
  it("A visitor who looked at BESPOKE and then asks for email only gets the UGX 100,000 email offer", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("radio", { name: "BESPOKE" }));
    fireEvent.click(screen.getByRole("button", { name: "Only need business email?" }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("button", { name: "Reveal my quotation" }));
    const result = screen.getByRole("region", { name: "Your quotation" });
    expect(result).toHaveTextContent("UGX 100,000");
    expect(result).not.toHaveTextContent("UGX 400,000");
  });
});
