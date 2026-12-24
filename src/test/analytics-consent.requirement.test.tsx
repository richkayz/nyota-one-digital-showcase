import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CookieConsent } from "@/components/site/CookieConsent";
import { GoogleAnalytics } from "@/components/site/GoogleAnalytics";
import { saveChoices } from "@/lib/consent";
vi.mock("@tanstack/react-router", () => ({
  useLocation: () => ({ pathname: "/" }),
  Link: ({ children }: { children: React.ReactNode }) => <a href="/privacy">{children}</a>,
}));
beforeEach(() => {
  localStorage.clear();
  document.getElementById("nyota-google-analytics")?.remove();
  (window as unknown as { consentAskEverywhere: boolean }).consentAskEverywhere = true;
  vi.stubEnv("VITE_LOVABLE_CONNECTOR_GOOGLE_ANALYTICS_API_KEY", "G-89EVKP5M73");
});
describe("Visitors control optional Google Analytics with privacy choices", () => {
  it("A visitor who has not accepted sees equal accept and reject choices and Google Analytics stays unloaded", async () => {
    render(
      <>
        <GoogleAnalytics />
        <CookieConsent />
      </>,
    );
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Reject all" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Accept all" })).toBeInTheDocument();
    expect(document.getElementById("nyota-google-analytics")).toBeNull();
  });
  it("A visitor accepting analytics allows the configured Google tag to load", async () => {
    render(
      <>
        <GoogleAnalytics />
        <CookieConsent />
      </>,
    );
    fireEvent.click(await screen.findByRole("button", { name: "Accept all" }));
    await waitFor(() =>
      expect(document.getElementById("nyota-google-analytics")).toHaveAttribute(
        "src",
        "https://www.googletagmanager.com/gtag/js?id=G-89EVKP5M73",
      ),
    );
  });
  it("A visitor rejecting analytics keeps Google Analytics disabled", async () => {
    render(
      <>
        <GoogleAnalytics />
        <CookieConsent />
      </>,
    );
    fireEvent.click(await screen.findByRole("button", { name: "Reject all" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(document.getElementById("nyota-google-analytics")).toBeNull();
  });
  it("A visitor withdrawing consent disables a previously loaded Google tag", async () => {
    render(
      <>
        <GoogleAnalytics />
        <CookieConsent />
      </>,
    );
    fireEvent.click(await screen.findByRole("button", { name: "Accept all" }));
    await waitFor(() => expect(document.getElementById("nyota-google-analytics")).not.toBeNull());
    act(() => saveChoices({ analytics: "denied" }));
    await waitFor(() =>
      expect((window as unknown as Record<string, unknown>)["ga-disable-G-89EVKP5M73"]).toBe(true),
    );
  });
});
