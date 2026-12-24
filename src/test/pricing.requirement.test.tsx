import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PriceTag } from "@/components/site/Sections";
import { QuotationBuilder } from "@/components/site/QuotationBuilder";
import { pricing } from "@/config/site";

describe("Prices shown are only the ones the owner confirmed", () => {
  it.each([".com", ".org", ".info"])(
    "A visitor choosing a %s domain sees the UGX 120,000 basic starter price",
    (domain) => {
      render(<QuotationBuilder />);
      fireEvent.click(screen.getByRole("button", { name: "Continue" }));
      fireEvent.click(screen.getByRole("radio", { name: domain }));
      fireEvent.click(screen.getByRole("button", { name: "Generate my quotation" }));
      const quotation = screen.getByRole("region", { name: "Your quotation" });
      expect(quotation).toHaveTextContent(`Domain name: ${domain}`);
      expect(quotation).toHaveTextContent("Annual subscription total");
      expect(quotation).toHaveTextContent("UGX 120,000");
      expect(quotation).toHaveTextContent("per year");
      expect(quotation).toHaveTextContent("Website design included free");
      expect(quotation).toHaveTextContent("same package price applies every year");
      expect(quotation).not.toHaveTextContent("UGX 250,000");
    },
  );

  it("A visitor choosing a Uganda domain sees UGX 250,000 including the domain, not UGX 270,000", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("radio", { name: "Uganda domain" }));
    fireEvent.click(screen.getByRole("button", { name: "Generate my quotation" }));
    const quotation = screen.getByRole("region", { name: "Your quotation" });
    expect(quotation).toHaveTextContent("Annual subscription total");
    expect(quotation).toHaveTextContent("UGX 250,000");
    expect(quotation).toHaveTextContent("per year");
    expect(quotation).toHaveTextContent("Website design included free");
    expect(quotation).toHaveTextContent("same package price applies every year");
    expect(quotation).not.toHaveTextContent("UGX 270,000");
    expect(quotation).toHaveTextContent("WhatsApp contact");
  });

  it("A visitor returning from a custom website to the basic starter has no advanced features in their starter quotation", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("radio", { name: "Custom website" }));
    fireEvent.click(screen.getByRole("radio", { name: "6+ pages" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Online payments" }));
    fireEvent.click(screen.getByRole("radio", { name: "Basic online presence" }));
    fireEvent.click(screen.getByRole("button", { name: "Generate my quotation" }));
    const quotation = screen.getByRole("region", { name: "Your quotation" });
    expect(quotation).toHaveTextContent("Annual subscription total");
    expect(quotation).toHaveTextContent("3 pages: Home, Contact, About");
    expect(quotation).not.toHaveTextContent("Online payments");
    expect(quotation).not.toHaveTextContent("6+ pages");
  });

  it("A visitor selecting website extras sees only the confirmed starting price and no invented payable total", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("radio", { name: "Custom website" }));
    fireEvent.click(screen.getByRole("radio", { name: "6+ pages" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Online payments" }));
    fireEvent.click(screen.getByRole("button", { name: "Generate my quotation" }));
    expect(screen.getByRole("region", { name: "Your quotation" })).toHaveTextContent("UGX 120,000");
    expect(screen.getByText(/Exact total unavailable/)).toBeInTheDocument();
    expect(screen.getByText(/selected features are not priced here/)).toBeInTheDocument();
  });

  it("A visitor requesting more than three email addresses is told extra addresses are not priced", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("radio", { name: "Professional Business Email" }));
    fireEvent.click(screen.getByRole("radio", { name: "More than 3 email addresses" }));
    fireEvent.click(screen.getByRole("button", { name: "Generate my quotation" }));
    expect(screen.getByRole("region", { name: "Your quotation" })).toHaveTextContent("UGX 100,000");
    expect(screen.getByText(/Additional addresses are not priced here/)).toBeInTheDocument();
  });

  it("Website design starts from UGX 120,000", () => {
    render(<PriceTag price={pricing.websites} />);

    expect(screen.getByText("Starting from")).toBeInTheDocument();
    expect(screen.getByText("UGX 120,000")).toBeInTheDocument();
    expect(screen.getByText("per year")).toBeInTheDocument();
    expect(screen.getByText(/website design included free/)).toBeInTheDocument();
    expect(screen.queryByText("On request")).not.toBeInTheDocument();
  });

  it("Business email starts from UGX 100,000 for the first 3 email addresses without a website", () => {
    render(<PriceTag price={pricing.email} />);

    expect(screen.getByText("Starting from")).toBeInTheDocument();
    expect(screen.getByText("UGX 100,000")).toBeInTheDocument();
    expect(
      screen.getByText("For the first 3 email addresses, without a website."),
    ).toBeInTheDocument();
  });

  it("A service with no confirmed price shows on request instead of a number", () => {
    render(<PriceTag price={{ ugx: null, usd: null, note: "Quoted per project." }} />);

    expect(screen.getByText("On request")).toBeInTheDocument();
    expect(screen.queryByText(/UGX|US\$/)).not.toBeInTheDocument();
  });

  it("A dollar price appears beside the shilling price only when one is set", () => {
    const { unmount } = render(<PriceTag price={{ ugx: 100_000, usd: null, note: "Note." }} />);
    expect(screen.queryByText(/US\$/)).not.toBeInTheDocument();
    unmount();

    render(<PriceTag price={{ ugx: 100_000, usd: 30, note: "Note." }} />);
    expect(screen.getByText("or from US$30")).toBeInTheDocument();
  });
});
