import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Home, Images, Info, LayoutGrid, Send, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { Logo } from "./Logo";

const navItems = [
  { to: "/", label: "Home", short: "Home", icon: Home },
  { to: "/what-we-do", label: "What We Do", short: "Services", icon: LayoutGrid },
  { to: "/our-work", label: "Our Work", short: "Work", icon: Images },
  { to: "/about", label: "About", short: "About", icon: Info },
  { to: "/pricing", label: "Pricing", short: "Pricing", icon: Sparkles },
  { to: "/contact", label: "Contact", short: "Contact", icon: Send },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={cn(
            "border-b transition-[background-color,border-color] duration-500",
            scrolled ? "border-border bg-background/95 backdrop-blur-lg" : "border-transparent",
          )}
        >
          <div className="shell flex h-16 items-center justify-between gap-4 lg:h-20">
            <Link to="/" aria-label="NyotaOne home" className="shrink-0">
              <Logo />
            </Link>

            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-1 rounded-full border border-border bg-card/70 p-1.5 backdrop-blur-md">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      activeOptions={{ exact: true }}
                      className="block rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors duration-300 hover:text-foreground data-[status=active]:bg-primary data-[status=active]:text-primary-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <Button asChild className="h-11 px-4.5 sm:px-5">
              <Link to="/pricing">
                Get a Quote
                <ArrowUpRight className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Phones and tablets: a tab bar within thumb reach, like an app. */}
      <nav
        aria-label="Mobile"
        className="dark pointer-events-none fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
      >
        <ul className="pointer-events-auto mx-auto grid max-w-lg grid-cols-6 gap-1 rounded-full border border-border bg-background/95 p-1.5 text-foreground shadow-lift backdrop-blur-md">
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                activeOptions={{ exact: true }}
                className="flex h-13 flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-semibold text-muted-foreground transition-colors duration-300 active:scale-95 data-[status=active]:bg-primary data-[status=active]:text-primary-foreground"
              >
                <item.icon className="size-5" aria-hidden="true" />
                {item.short}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
