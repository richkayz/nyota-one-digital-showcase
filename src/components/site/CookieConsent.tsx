import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { needsAnswer, readChoice, saveChoices, onConsentChange } from "@/lib/consent";

export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [privacySignal, setPrivacySignal] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const policy = useLocation().pathname === "/privacy";
  useEffect(() => {
    let active = true;
    const refresh = () => {
      void needsAnswer(["analytics"]).then((required) => {
        if (active && required) setOpen(true);
      });
    };
    const show = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setPrivacySignal(
        (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true,
      );
      setSettings(true);
      setOpen(true);
    };
    refresh();
    window.addEventListener("nyota-cookie-settings", show);
    const unsubscribe = onConsentChange(refresh);
    return () => {
      active = false;
      unsubscribe();
      window.removeEventListener("nyota-cookie-settings", show);
    };
  }, []);
  useEffect(() => {
    if (!open || !panel.current) return;
    const el = panel.current;
    const previous = document.activeElement as HTMLElement | null;
    if (policy) {
      const resize = new ResizeObserver(() => {
        document.body.style.paddingBottom = `${el.offsetHeight + 32}px`;
      });
      resize.observe(el);
      return () => {
        resize.disconnect();
        document.body.style.paddingBottom = "";
      };
    }
    const siblings = Array.from(document.body.children).filter(
      (item) => item instanceof HTMLElement && !item.contains(el),
    ) as HTMLElement[];
    const original = siblings.map((item) => item.inert);
    siblings.forEach((item) => {
      item.inert = true;
    });
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    el.querySelector<HTMLElement>("button")?.focus();
    const trap = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        return;
      }
      if (event.key !== "Tab") return;
      const controls = Array.from(
        el.querySelectorAll<HTMLElement>("button:not([disabled]),a[href],input:not([disabled])"),
      );
      const first = controls[0],
        last = controls.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", trap);
    return () => {
      siblings.forEach((item, index) => {
        item.inert = original[index] ?? false;
      });
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", trap);
      previous?.focus();
    };
  }, [open, policy, settings]);
  const choose = (granted: boolean) => {
    saveChoices({ analytics: granted ? "granted" : "denied" });
    setOpen(false);
    setSettings(false);
  };
  if (!open) return null;
  return (
    <div
      className={
        policy
          ? "fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-lg"
          : "fixed inset-0 z-[100] flex items-center justify-center bg-foreground/60 p-3"
      }
    >
      <div
        ref={panel}
        role={policy ? undefined : "dialog"}
        aria-modal={policy ? undefined : true}
        aria-labelledby="cookie-title"
        aria-describedby="cookie-description"
        className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-background p-6 text-foreground shadow-lift sm:p-8"
      >
        <h2 id="cookie-title" className="display text-3xl">
          {settings ? "Cookie settings" : "Your privacy choices"}
        </h2>
        <p id="cookie-description" className="mt-4 text-sm leading-relaxed text-muted-foreground">
          We count visits without identifying you. If you accept analytics cookies, we also measure
          clicks, quotations and other actions. This helps us improve the site.
        </p>
        <Link
          to="/privacy"
          className="mt-3 inline-block text-sm font-semibold text-brand underline underline-offset-4"
        >
          Read our privacy information
        </Link>
        {settings && (
          <div className="mt-5 space-y-5 border-y border-border py-5">
            <div>
              <p className="font-semibold">Necessary · Always on</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Keeps the website and your saved privacy choices working.
              </p>
            </div>
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="analytics-consent" className="text-sm font-semibold">
                Analytics, provided by Lovable and Google
              </label>
              <Switch
                id="analytics-consent"
                checked={analytics}
                disabled={privacySignal}
                onCheckedChange={setAnalytics}
              />
            </div>
            {privacySignal && (
              <p className="text-sm">Your browser’s privacy signal keeps analytics off.</p>
            )}
          </div>
        )}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button variant="outline" className="h-12" onClick={() => choose(false)}>
            Reject all
          </Button>
          <Button variant="outline" className="h-12" onClick={() => choose(true)}>
            Accept all
          </Button>
        </div>
        {settings ? (
          <Button className="mt-3 h-12 w-full" onClick={() => choose(analytics && !privacySignal)}>
            Save settings
          </Button>
        ) : (
          <button
            type="button"
            className="mt-4 min-h-11 w-full text-sm font-semibold text-brand underline underline-offset-4"
            onClick={() => {
              setAnalytics(readChoice("analytics") === "granted");
              setSettings(true);
            }}
          >
            Cookie settings
          </button>
        )}
      </div>
    </div>
  );
}
