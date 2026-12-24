import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { QuotationBuilder } from "@/components/site/QuotationBuilder";
import { CustomerNextSteps } from "@/components/site/CustomerGuidance";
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

describe("Visitors can get a package recommendation from their business needs", () => {
  it("A visitor with rarely changing business content is guided to LAUNCH", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("button", { name: "Help me choose a package" }));
    fireEvent.click(
      screen.getByRole("button", { name: "A business presence to explain what we do" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Rarely" }));
    fireEvent.click(screen.getByRole("button", { name: "Use LAUNCH" }));
    expect(screen.getByRole("heading", { name: "Your address on the web." })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Package preview" })).toHaveTextContent("UGX 120,000");
  });
  it("A visitor with occasional updates is guided to GROWTH but can choose LAUNCH instead", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("button", { name: "Help me choose a package" }));
    fireEvent.click(
      screen.getByRole("button", { name: "A business presence to explain what we do" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Occasional updates" }));
    expect(screen.getByRole("button", { name: "Use GROWTH" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "LAUNCH" }));
    expect(screen.getByRole("group", { name: "Package preview" })).toHaveTextContent("UGX 120,000");
  });
  it("A visitor needing a blog or advanced features is guided to a BESPOKE scope review", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("button", { name: "Help me choose a package" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Custom functionality, a blog or a larger project" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Use BESPOKE" }));
    expect(screen.getByRole("group", { name: "Package preview" })).toHaveTextContent(
      "Starting reference only",
    );
    expect(
      screen.getByText(
        "BESPOKE domain requirements are assessed and quoted separately. No domain charge is added to a fixed total.",
      ),
    ).toBeInTheDocument();
  });
});
describe("Visitors can explore next steps and common questions before enquiring", () => {
  it("A visitor can read the quotation-to-launch steps and open payment and renewal answers", () => {
    render(<CustomerNextSteps />);
    const section = screen.getByRole("region", { name: "What happens next?" });
    expect(within(section).getByRole("heading", { name: "Share your brief" })).toBeInTheDocument();
    expect(
      within(section).getByRole("heading", { name: "Design, review & launch" }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "How do payment and yearly costs work?" }));
    expect(
      within(
        screen.getByRole("region", { name: "How do payment and yearly costs work?" }),
      ).getByText(/Pay a 50% deposit before work starts/),
    ).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "How long will my project take?" }));
    expect(screen.getByText(/a preferred date is not a guaranteed deadline/)).toBeVisible();
  });
});
