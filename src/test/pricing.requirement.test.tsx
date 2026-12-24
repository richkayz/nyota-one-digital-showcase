import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { QuotationBuilder } from "@/components/site/QuotationBuilder";
import { PriceTag } from "@/components/site/Sections";
import { pricing } from "@/config/site";
vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    search,
    children,
    ...props
  }: {
    to: string;
    search?: unknown;
    children: React.ReactNode;
  }) => (
    <a
      href={`${to}${search ? `?${new URLSearchParams(search as Record<string, string>)}` : ""}`}
      {...props}
    >
      {children}
    </a>
  ),
}));
function quotation(name: string, domain = "Generic domain", additional = "0") {
  render(<QuotationBuilder />);
  fireEvent.click(screen.getByRole("radio", { name }));
  fireEvent.click(screen.getByRole("radio", { name: domain }));
  fireEvent.change(screen.getByLabelText("Additional email accounts"), {
    target: { value: additional },
  });
  fireEvent.click(screen.getByRole("button", { name: "Reveal my quotation" }));
  return screen.getByRole("region", { name: "Your quotation" });
}
describe("Prices shown are only the ones the owner confirmed", () => {
  it("A visitor choosing LAUNCH and an included generic domain sees a one-time total of UGX 120,000", () => {
    const result = quotation("LAUNCH");
    expect(result).toHaveTextContent("UGX 120,000");
    expect(result).toHaveTextContent("One-time project total");
    expect(result).toHaveTextContent("Included email accounts1");
    expect(result).not.toHaveTextContent("UGX 150,000");
  });
  it("A visitor choosing LAUNCH and a Uganda domain sees a one-time total of UGX 270,000", () => {
    const result = quotation("LAUNCH", "Uganda domain");
    expect(result).toHaveTextContent("UGX 270,000");
    expect(result).toHaveTextContent("Domain additional chargeUGX 150,000");
  });
  it("A visitor choosing GROWTH and an included generic domain sees a one-time total of UGX 250,000", () => {
    const result = quotation("GROWTH");
    expect(result).toHaveTextContent("UGX 250,000");
    expect(result).toHaveTextContent("Included email accounts3");
    expect(result).toHaveTextContent("UGX 0 per year");
  });
  it("A visitor choosing GROWTH and a Uganda domain sees a one-time total of UGX 400,000", () => {
    const result = quotation("GROWTH", "Uganda domain");
    expect(result).toHaveTextContent("UGX 400,000");
  });
  it("A visitor requesting 48 additional LAUNCH inboxes has 49 total accounts and pays UGX 2,400,000 annually", () => {
    const result = quotation("LAUNCH", "Generic domain", "48");
    expect(result).toHaveTextContent("Total email accounts49");
    expect(result).toHaveTextContent("Annual rate per additional inboxUGX 50,000 / year");
    expect(result).toHaveTextContent("UGX 2,400,000 per year");
    expect(result).toHaveTextContent("One-time project totalUGX 120,000");
  });
  it("A visitor requesting 49 additional LAUNCH inboxes has 50 total accounts and pays UGX 1,470,000 annually", () => {
    const result = quotation("LAUNCH", "Generic domain", "49");
    expect(result).toHaveTextContent("Total email accounts50");
    expect(result).toHaveTextContent("Annual rate per additional inboxUGX 30,000 / year");
    expect(result).toHaveTextContent("UGX 1,470,000 per year");
    expect(result).toHaveTextContent("One-time project totalUGX 120,000");
  });
  it("A visitor requesting 46 additional GROWTH inboxes has 49 total accounts and pays UGX 2,300,000 annually", () => {
    const result = quotation("GROWTH", "Generic domain", "46");
    expect(result).toHaveTextContent("Total email accounts49");
    expect(result).toHaveTextContent("UGX 2,300,000 per year");
  });
  it("A visitor requesting 47 additional GROWTH inboxes has 50 total accounts and pays UGX 1,410,000 annually", () => {
    const result = quotation("GROWTH", "Generic domain", "47");
    expect(result).toHaveTextContent("Total email accounts50");
    expect(result).toHaveTextContent("UGX 1,410,000 per year");
    expect(result).toHaveTextContent("One-time project totalUGX 250,000");
  });
  it("A visitor requesting 52 total GROWTH inboxes pays only for the 49 additional inboxes at the bulk rate", () => {
    const result = quotation("GROWTH", "Generic domain", "49");
    expect(result).toHaveTextContent("Total email accounts52");
    expect(result).toHaveTextContent("UGX 1,470,000 per year");
  });
  it("A visitor cannot continue with negative additional inboxes", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("radio", { name: "LAUNCH" }));
    fireEvent.click(screen.getByRole("radio", { name: "Generic domain" }));
    fireEvent.change(screen.getByLabelText("Additional email accounts"), {
      target: { value: "-1" },
    });
    expect(screen.getByRole("button", { name: "Reveal my quotation" })).toBeDisabled();
    expect(screen.getByRole("alert")).toHaveTextContent("whole number");
  });
  it("A visitor cannot continue with fractional additional inboxes", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("radio", { name: "GROWTH" }));
    fireEvent.click(screen.getByRole("radio", { name: "Generic domain" }));
    fireEvent.change(screen.getByLabelText("Additional email accounts"), {
      target: { value: "1.5" },
    });
    expect(screen.getByRole("button", { name: "Reveal my quotation" })).toBeDisabled();
  });
  it("A visitor choosing BESPOKE receives a scope request instead of an invented payable total", () => {
    render(<QuotationBuilder />);
    fireEvent.click(screen.getByRole("radio", { name: "BESPOKE" }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.change(screen.getByLabelText("Project requirements"), {
      target: { value: "A content platform with a blog and member accounts." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Review custom request" }));
    const result = screen.getByRole("region", { name: "Your quotation" });
    expect(result).toHaveTextContent("Starting from UGX 400,000");
    expect(result).toHaveTextContent("not a fixed quotation");
    expect(result).toHaveTextContent("Domain and email requirements are quoted separately");
    expect(result).not.toHaveTextContent("One-time project total");
    expect(result).toHaveTextContent("Design included free");
    expect(result).toHaveTextContent(
      "Renewal matches the individually agreed starting package price",
    );
    expect(result).toHaveTextContent("Pay 50% before work and 50% before launch");
  });
  it("Business email shows UGX 100,000 for the first three addresses without a website or invented billing period", () => {
    render(<PriceTag price={pricing.email} />);
    expect(screen.getByText("UGX 100,000")).toBeInTheDocument();
    expect(
      screen.getByText("For the first 3 email addresses, without a website."),
    ).toBeInTheDocument();
    expect(screen.queryByText("per year")).not.toBeInTheDocument();
  });
  it("A visitor sees free included design and the confirmed LAUNCH yearly renewal", () => {
    render(<PriceTag price={pricing.websites} />);
    expect(screen.getByText("UGX 120,000")).toBeInTheDocument();
    expect(
      screen.getByText(/Design included free.*renewal UGX 120,000 per year/),
    ).toBeInTheDocument();
  });
  it("A LAUNCH visitor sees UGX 120,000 renewal and two UGX 60,000 payments without folding annual inbox costs into them", () => {
    const result = quotation("LAUNCH", "Generic domain", "2");
    const terms = within(result).getByRole("group", { name: "Renewal and payment terms" });
    expect(terms).toHaveTextContent("UGX 120,000 per year");
    expect(terms).toHaveTextContent("50% deposit · Before work startsUGX 60,000");
    expect(terms).toHaveTextContent("50% balance · Before launchUGX 60,000");
    expect(result).toHaveTextContent("UGX 100,000 per year");
  });
  it("A GROWTH visitor sees UGX 250,000 yearly renewal and two UGX 125,000 initial payments", () => {
    const result = quotation("GROWTH");
    const terms = within(result).getByRole("group", { name: "Renewal and payment terms" });
    expect(terms).toHaveTextContent("UGX 250,000 per year");
    expect(terms).toHaveTextContent("50% deposit · Before work startsUGX 125,000");
    expect(terms).toHaveTextContent("50% balance · Before launchUGX 125,000");
  });
  it("A LAUNCH visitor choosing a Uganda domain pays two UGX 135,000 initial payments while renewal remains UGX 120,000", () => {
    const result = quotation("LAUNCH", "Uganda domain");
    const terms = within(result).getByRole("group", { name: "Renewal and payment terms" });
    expect(terms).toHaveTextContent("UGX 120,000 per year");
    expect(terms).toHaveTextContent("50% deposit · Before work startsUGX 135,000");
    expect(terms).toHaveTextContent("50% balance · Before launchUGX 135,000");
  });
  it("A GROWTH visitor choosing a Uganda domain pays two UGX 200,000 initial payments while renewal remains UGX 250,000", () => {
    const result = quotation("GROWTH", "Uganda domain");
    const terms = within(result).getByRole("group", { name: "Renewal and payment terms" });
    expect(terms).toHaveTextContent("UGX 250,000 per year");
    expect(terms).toHaveTextContent("50% deposit · Before work startsUGX 200,000");
    expect(terms).toHaveTextContent("50% balance · Before launchUGX 200,000");
  });
});
