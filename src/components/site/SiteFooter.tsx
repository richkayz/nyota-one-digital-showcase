import { Link } from "@tanstack/react-router";

import { brand, contact, socials, whatsappUrl } from "@/config/site";

import { Logo } from "./Logo";
import { Constellation } from "./Stars";

const links = [
  { to: "/", label: "Home" },
  { to: "/what-we-do", label: "What We Do" },
  { to: "/our-work", label: "Our Work" },
  { to: "/about", label: "About" },
  { to: "/pricing", label: "Pricing" },
  { to: "/contact", label: "Contact" },
] as const;

const heading = "eyebrow text-brand";
const item =
  "inline-block py-1.5 text-[15px] text-muted-foreground transition-colors hover:text-foreground";

export function SiteFooter() {
  return (
    <footer className="dark relative overflow-hidden bg-background text-foreground">
      <Constellation className="pointer-events-none absolute -top-6 -right-16 w-[30rem] text-gold/50 sm:right-0" />
      <div className="shell relative pt-16 pb-32 lg:pt-24 lg:pb-12">
        <Link to="/" aria-label="NyotaOne home" className="inline-block">
          <Logo large />
        </Link>
        <p className="display mt-10 max-w-4xl text-[2.6rem] sm:text-6xl lg:text-7xl">
          Thoughtfully designed. <em>Professionally built.</em>
        </p>

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-border pt-10 lg:grid-cols-4">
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
                <Link to="/what-we-do" hash="websites" className={item}>
                  Website design &amp; development
                </Link>
              </li>
              <li>
                <Link to="/what-we-do" hash="business-email" className={item}>
                  Professional business email
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h2 className={heading}>Contact</h2>
            <ul className="mt-4">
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
            <h2 className={heading}>Social</h2>
            <ul className="mt-4 flex flex-wrap gap-x-5">
              {socials.map((social) => (
                <li key={social.label}>
                  {social.href ? (
                    <a href={social.href} target="_blank" rel="noreferrer" className={item}>
                      {social.label}
                    </a>
                  ) : (
                    <span className="inline-block py-1.5 text-[15px] text-muted-foreground/70">
                      {social.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <p>{brand.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
