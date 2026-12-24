import { useLocation } from "@tanstack/react-router";
import { useEffect } from "react";
import { canTrack, onConsentChange } from "@/lib/consent";

export function GoogleAnalytics() {
  const pathname = useLocation().pathname;
  useEffect(() => {
    window.dispatchEvent(new Event("nyota-page-changed"));
  }, [pathname]);
  useEffect(() => {
    const id = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_ANALYTICS_API_KEY"];
    if (!id || !/^G-[A-Z0-9]+$/.test(id)) return;
    let disposed = false;
    let configured = false;
    const g = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
    const disable = (value: boolean) => {
      (window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = value;
    };
    const safePage = () => !location.search && !location.pathname.startsWith("/contact");
    const start = async () => {
      const allowed = await canTrack("analytics");
      if (disposed) return;
      disable(!allowed || !safePage());
      if (!allowed || !safePage() || configured) return;
      configured = true;
      g.dataLayer ??= [];
      g.gtag ??= function () {
        g.dataLayer?.push(arguments);
      };
      g.gtag("set", "developer_id.dZjgwMW", true);
      g.gtag("js", new Date());
      g.gtag("config", id, {
        page_location: location.origin + location.pathname,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
      const script = document.createElement("script");
      script.id = "nyota-google-analytics";
      script.defer = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
      document.head.appendChild(script);
    };
    const conversion = (event: Event) => {
      const data = (
        event as CustomEvent<{
          name: string;
          properties?: Record<string, string | number | boolean>;
        }>
      ).detail;
      void canTrack("analytics").then((allowed) => {
        if (!allowed || disposed || !safePage()) return;
        g.gtag?.("event", data.name, {
          ...data.properties,
          page_location: location.origin + location.pathname,
        });
      });
    };
    const links = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest("a");
      if (!link) return;
      const url = new URL(link.href, location.href);
      // Quotation and brief text travel in Contact's query. Never let GA's automatic
      // history or outbound-link measurement collect them, or mailto/WhatsApp bodies.
      if (
        url.search ||
        url.pathname.startsWith("/contact") ||
        url.protocol === "mailto:" ||
        url.hostname === "wa.me"
      )
        disable(true);
      const name =
        url.protocol === "mailto:"
          ? "email_click"
          : url.hostname === "wa.me"
            ? "whatsapp_click"
            : null;
      if (name) {
        void canTrack("analytics").then((allowed) => {
          if (!allowed) return;
          window.__lovableEvents?.track?.(`project.${name}`);
          // Send only the named action, not the destination or message.
          if (safePage() && configured) {
            disable(false);
            g.gtag?.("event", name, { page_location: location.origin + location.pathname });
            disable(true);
          }
        });
      }
    };
    void start();
    const unsubscribe = onConsentChange(() => {
      void start();
    });
    document.addEventListener("click", links, true);
    window.addEventListener("nyota-conversion", conversion);
    const changed = () => {
      void start();
    };
    window.addEventListener("nyota-page-changed", changed);
    return () => {
      disposed = true;
      unsubscribe();
      document.removeEventListener("click", links, true);
      window.removeEventListener("nyota-conversion", conversion);
      window.removeEventListener("nyota-page-changed", changed);
    };
  }, []);
  return null;
}
