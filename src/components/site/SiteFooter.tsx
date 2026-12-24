import { Link } from "@tanstack/react-router";

import {
  brand,
  contact,
  emailServices,
  socials,
  websiteServices,
  whatsappUrl,
} from "@/config/site";

import { Logo } from "./Logo";

const links = [
  { to: "/", label: "Home" },
  { to: "/what-we-do", label: "What We Do" },
  { to: "/our-work", label: "Our Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const heading = "eyebrow text-brand";
const item = "text-sm text-muted-foreground transition-colors hover:text-foreground";

export function SiteFooter() {
  return (
    <footer className="dark border-t border-border bg-background text-foreground">
      <div className="shell py-16 lg:py-24">
        <p className="max-w-4xl font-display text-4xl leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
          Thoughtfully designed. <span className="text-brand">Professionally built.</span>
        </p>

        <div className="mt-16 grid gap-12 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.1fr_1.1fr_1.2fr]">
          <div>
            <Link to="/" aria-label="NyotaOne home">
              <Logo />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {brand.tagline} Websites and professional business email for ambitious businesses,
              organisations and individuals in Uganda and beyond.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className={heading}>Explore</h2>
            <ul className="mt-5 space-y-3">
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
            <h2 className={heading}>Website design</h2>
            <ul className="mt-5 space-y-3">
              {websiteServices.map((service) => (
                <li key={service}>
                  <Link to="/what-we-do" hash="websites" className={item}>
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={heading}>Business email</h2>
            <ul className="mt-5 space-y-3">
              {emailServices.map((service) => (
                <li key={service}>
                  <Link to="/what-we-do" hash="business-email" className={item}>
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={heading}>Contact</h2>
            <ul className="mt-5 space-y-3">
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
            <h2 className={`${heading} mt-9`}>Social</h2>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {socials.map((social) => (
                <li key={social.label}>
                  {social.href ? (
                    <a href={social.href} target="_blank" rel="noreferrer" className={item}>
                      {social.label}
                    </a>
                  ) : (
                    <span className="text-sm text-muted-foreground/70">{social.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <p>Website design &amp; development · Professional business email</p>
        </div>
      </div>
    </footer>
  );
}
