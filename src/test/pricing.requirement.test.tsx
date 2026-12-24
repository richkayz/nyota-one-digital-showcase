import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PriceTag } from "@/components/site/Sections";
import { pricing } from "@/config/site";

describe("Prices shown are only the ones the owner confirmed", () => {
  it("Website design starts from UGX 120,000", () => {
    render(<PriceTag price={pricing.websites} />);

    expect(screen.getByText("Starting from")).toBeInTheDocument();
    expect(screen.getByText("UGX 120,000")).toBeInTheDocument();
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
