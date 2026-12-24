import { googleBusinessProfileUrl } from "@/config/seo";
import { Link } from "@tanstack/react-router";

import { brand, contact, whatsappUrl } from "@/config/site";

import { Logo } from "./Logo";
import { ArrowButton } from "./Bits";

const links = [
  { to: "/", label: "Home" },
  { to: "/what-we-do", label: "What We Do" },
  { to: "/our-work", label: "Our Work" },
  { to: "/about", label: "About" },
  { to: "/pricing", label: "Pricing" },
  { to: "/contact", label: "Contact" },
  { to: "/insights", label: "Insights" },
  { to: "/privacy", label: "Privacy" },
] as const;

const heading = "eyebrow text-brand";
const item =
  "inline-block py-1.5 text-[15px] text-muted-foreground transition-colors hover:text-foreground";

export function SiteFooter() {
  return (
    <footer className="dark relative overflow-hidden bg-background text-foreground">
      <div className="shell relative pt-16 pb-32 lg:pt-24 lg:pb-12">
        <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
          <Link to="/" aria-label="NyotaOne home" className="inline-block">
            <Logo />
          </Link>
          <p className="eyebrow text-brand">Your next chapter starts here.</p>
        </div>
        <p className="display mt-10 max-w-4xl text-[2.6rem] sm:text-6xl lg:text-7xl">
          Thoughtfully designed. <em>Professionally built.</em>
        </p>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-border pt-10 lg:grid-cols-4">
          <nav aria-label="Footer">
            <h2 className={heading}>Explore</h2>
            <ul className="mt-4">
              {links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={item}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={heading}>Services</h2>
            <ul className="mt-4">
              <li>
                <Link to="/website-design" className={item}>
                  Website design &amp; development
                </Link>
              </li>
              <li>
                <Link to="/business-email" className={item}>
                  Professional business email
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h2 className={heading}>Contact</h2>
            <ul className="mt-4">
              {googleBusinessProfileUrl && (
                <li>
                  <a
                    href={googleBusinessProfileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={item}
                  >
                    NyotaOne on Google
                  </a>
                </li>
              )}
              <li>
                <a href={`mailto:${contact.email}`} className={item}>
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className={item}>
                  WhatsApp {contact.whatsapp}
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h2 className={heading}>A clear way forward</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Choose your package. See your quotation. Build your next chapter.
            </p>
            <div className="mt-5">
              <ArrowButton to="/pricing" variant="outline" size="lg">
                Explore Pricing
              </ArrowButton>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <button
            type="button"
            className="min-h-11 text-left underline underline-offset-4"
            onClick={() => window.dispatchEvent(new Event("nyota-cookie-settings"))}
          >
            Cookie settings
          </button>
          <p>{brand.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
