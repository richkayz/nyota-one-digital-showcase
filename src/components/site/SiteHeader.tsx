import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";

import { Button } from "@/components/ui/button";
import { contact, whatsappUrl } from "@/config/site";
import { cn } from "@/lib/utils";

import { Logo } from "./Logo";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/what-we-do", label: "What We Do" },
  { to: "/our-work", label: "Our Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="dark fixed inset-x-0 top-0 z-50 text-foreground">
      <div
        className={cn(
          "border-b transition-[background-color,border-color] duration-500",
          scrolled || open
            ? "border-border bg-background/90 backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="shell flex h-18 items-center justify-between gap-6">
          <Link to="/" aria-label="NyotaOne home" className="relative z-10">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    activeOptions={{ exact: true }}
                    className="group relative py-2 text-sm font-medium text-foreground/75 transition-colors hover:text-foreground data-[status=active]:text-foreground"
                  >
                    {item.label}
                    <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-brand transition-transform duration-500 ease-out-expo group-hover:scale-x-100 group-data-[status=active]:scale-x-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Button asChild className="hidden h-11 px-5 sm:inline-flex">
              <Link to="/contact">
                Start a Project
                <ArrowUpRight className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </Link>
            </Button>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
              className="relative z-10 inline-flex size-11 cursor-pointer items-center justify-center border border-border text-foreground transition-colors hover:border-foreground lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-18 bottom-0 overflow-y-auto bg-background lg:hidden"
      >
        {open && (
          <div className="shell flex min-h-full flex-col justify-between gap-12 py-10">
            <nav aria-label="Mobile">
              <ul>
                {navItems.map((item, index) => (
                  <li
                    key={item.to}
                    className="menu-item border-b border-border"
                    style={{ "--menu-delay": `${index * 60}ms` } as CSSProperties}
                  >
                    <Link
                      to={item.to}
                      activeOptions={{ exact: true }}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-5 font-display text-4xl font-semibold tracking-tight text-foreground/70 data-[status=active]:text-foreground"
                    >
                      {item.label}
                      <span className="font-sans text-xs font-medium tracking-widest text-brand">
                        0{index + 1}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div
              className="menu-item space-y-5"
              style={{ "--menu-delay": "320ms" } as CSSProperties}
            >
              <Button asChild size="xl" className="w-full">
                <Link to="/contact" onClick={() => setOpen(false)}>
                  Start a Project
                  <ArrowUpRight />
                </Link>
              </Button>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <a href={`mailto:${contact.email}`} className="hover:text-foreground">
                  {contact.email}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-foreground"
                >
                  WhatsApp {contact.whatsapp}
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
