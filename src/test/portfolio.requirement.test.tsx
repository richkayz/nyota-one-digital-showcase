import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Hero } from "@/components/site/Hero";
import { WorkGrid } from "@/components/site/WorkGrid";
vi.mock("@/components/site/Reveal", () => ({
  Reveal: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));
vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: React.ReactNode }) => (
    <a href={to}>{children}</a>
  ),
}));
describe("Visitors can explore clearly labelled website concepts", () => {
  it("A visitor can switch the homepage preview from travel to corporate", () => {
    render(<Hero />);
    const corporate = screen.getByRole("button", { name: "Corporate" });
    fireEvent.click(corporate);
    expect(corporate).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Travel" })).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText("meridianadvisory.com")).toBeInTheDocument();
  });
  it("A visitor choosing travel sees the travel concept and no unrelated projects", () => {
    render(<WorkGrid />);
    fireEvent.click(screen.getByRole("button", { name: "Travel & tourism" }));
    expect(screen.getByRole("button", { name: "View project: Nuru Journeys" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "View project: Meridian Advisory" }),
    ).not.toBeInTheDocument();
  });
  it("A visitor opening a concept sees its description and knows it is not completed client work", () => {
    render(<WorkGrid />);
    fireEvent.click(screen.getByRole("button", { name: "View project: Nuru Journeys" }));
    expect(screen.getByRole("dialog")).toHaveTextContent("not a completed client project");
    expect(screen.getByRole("link", { name: "Explore packages" })).toHaveAttribute(
      "href",
      "/pricing",
    );
  });
  it("A visitor returning to all styles sees projects across different industries", () => {
    render(<WorkGrid />);
    fireEvent.click(screen.getByRole("button", { name: "Travel & tourism" }));
    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByRole("button", { name: "View project: Nuru Journeys" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "View project: Meridian Advisory" }),
    ).toBeInTheDocument();
  });
});
