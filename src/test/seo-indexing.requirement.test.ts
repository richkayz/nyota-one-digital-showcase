import { describe, expect, it, vi } from "vitest";
vi.mock("@tanstack/react-start/server-entry", () => ({
  default: {
    fetch: async () =>
      new Response("<html><body>Website</body></html>", {
        headers: { "Content-Type": "text/html" },
      }),
  },
}));
import server from "@/server";
import { Route as sitemap } from "@/routes/sitemap[.]xml";

describe("Only the canonical production website is indexable", () => {
  for (const host of [
    "localhost:8080",
    "id-preview--example.lovable.app",
    "id-preview-6--example.lovable.app",
    "id-preview-a123--example.lovable.app",
    "live--e908bab7-8424-4c87-bcb5-56e90e92acc2.workspace.lovable.app",
    "nyota-one-digital-showcase.lovable.app",
  ]) {
    it(`A crawler visiting ${host} is told not to index the page`, async () => {
      const response = await server.fetch(new Request(`https://${host}/pricing`), {}, {});
      expect(response.headers.get("X-Robots-Tag")).toBe("noindex, nofollow");
    });
  }
  it("A crawler visiting nyotaone.com is not blocked from indexing", async () => {
    const response = await server.fetch(new Request("https://nyotaone.com/pricing"), {}, {});
    expect(response.headers.get("X-Robots-Tag")).toBeNull();
  });
  it("A customer visiting www is permanently redirected to the same canonical page", async () => {
    const response = await server.fetch(
      new Request("https://www.nyotaone.com/pricing?service=email"),
      {},
      {},
    );
    expect(response.status).toBe(308);
    expect(response.headers.get("Location")).toBe("https://nyotaone.com/pricing?service=email");
  });
});
describe("Search engines can discover all public guides and services", () => {
  it("A crawler receives canonical service and article URLs in the sitemap", async () => {
    const handler = sitemap.options.server?.handlers;
    if (!handler || typeof handler === "function" || typeof handler.GET !== "function")
      throw new Error("Sitemap GET handler missing");
    const response = await handler.GET({} as never);
    const xml = await response.text();
    expect(response.headers.get("Content-Type")).toBe("application/xml");
    expect(xml).toContain("<loc>https://nyotaone.com/website-design</loc>");
    expect(xml).toContain("<loc>https://nyotaone.com/business-email</loc>");
    expect(xml).toContain("<loc>https://nyotaone.com/insights/website-design-cost-uganda</loc>");
    expect(xml).not.toContain("localhost");
    expect(xml.match(/<loc>/g)).toHaveLength(20);
  });
});
