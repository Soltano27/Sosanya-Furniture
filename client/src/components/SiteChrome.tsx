"use client";

/**
 * SOSANYA STYLE REMINDER — The site is a warm atelier, not a generic shop.
 * Navigation must always give every visitor a clear next action.
 */

import {
  Menu,
  MessageCircle,
  Phone,
  X,
  MapPin,
  ArrowUpRight,
  Instagram,
  Facebook,
  Linkedin,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  assets,
  contacts,
  navItems,
  serviceAreas,
  whatsapp,
} from "@/lib/site-data";

function BrandLogo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link
      href="/"
      className={`brand-logo ${inverse ? "brand-logo--inverse" : ""}`}
      aria-label="Sosanya Upholsteries and Furnitures home"
    >
      <img
        src={inverse ? assets.logoDark : assets.logoLight}
        alt="Sosanya Upholsteries and Furnitures"
      />
    </Link>
  );
}

export function PageHeader() {
  const [open, setOpen] = useState(false);
  const location = usePathname();

  return (
    <>
      <div className="topline">
        <div className="site-container topline__inner">
          <span>
            <span className="pulse-dot" /> Handmade in Abeokuta. Delivered
            across Ogun & beyond.
          </span>
          <a href={contacts.phoneLink}>{contacts.phoneDisplay}</a>
        </div>
      </div>
      <header className="site-header">
        <div className="site-container header__inner">
          <BrandLogo />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={
                  location === item.href
                    ? "nav-link nav-link--active"
                    : "nav-link"
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <a
              className="header-phone"
              href={contacts.phoneLink}
              aria-label="Call Sosanya Upholsteries"
            >
              <Phone size={17} />
            </a>
            <a
              className="button button--primary button--small"
              href={whatsapp(
                "Hello Sosanya Upholsteries, I would like to ask about a furniture order.",
              )}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} /> Ask on WhatsApp
            </a>
            <button
              className="mobile-menu-button"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {open && (
          <div className="mobile-menu">
            <nav aria-label="Mobile navigation">
              {navItems.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="mobile-nav-link"
                >
                  <span className="ticket-index">0{index + 1}</span>
                  {item.label}
                  <ArrowUpRight size={18} />
                </Link>
              ))}
            </nav>
            <a
              className="button button--primary button--block"
              href={whatsapp(
                "Hello Sosanya Upholsteries, I need help choosing furniture for my space.",
              )}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} /> Tell us what you need
            </a>
          </div>
        )}
      </header>
    </>
  );
}

export function PageFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container footer__grid">
        <div className="footer-brand">
          <BrandLogo inverse />
          <p>
            Custom furniture and transformations for homes and businesses that
            want to feel fully lived in.
          </p>
          <div className="social-links">
            <a
              href={contacts.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Sosanya Upholsteries on Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href={contacts.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Sosanya Upholsteries on Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href={contacts.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Sosanya Upholsteries on LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={whatsapp(
                "Hello Sosanya Upholsteries, I would like to make an enquiry.",
              )}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>
        <div>
          <p className="footer-label">Explore</p>
          <div className="footer-links">
            {navItems.slice(0, 4).map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="footer-label">Workshop & contact</p>
          <div className="footer-contact">
            <a href={contacts.phoneLink}>{contacts.phoneDisplay}</a>
            <a href={`mailto:${contacts.email}`}>{contacts.email}</a>
            <a href={contacts.map} target="_blank" rel="noreferrer">
              <MapPin size={16} /> No. 22, Progressive Street, Abeokuta
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="site-container footer-bottom__inner">
          <span>
            © {new Date().getFullYear()} Sosanya Upholsteries and Furnitures.
          </span>
          <span>Serving {serviceAreas.join(" · ")}</span>
        </div>
      </div>
    </footer>
  );
}

export function MobileContactDock() {
  return (
    <div className="mobile-dock" aria-label="Quick contact actions">
      <a href={contacts.phoneLink}>
        <Phone size={18} />
        <span>Call</span>
      </a>
      <a
        href={whatsapp(
          "Hello Sosanya Upholsteries, I would like to ask about a furniture order.",
        )}
        target="_blank"
        rel="noreferrer"
        className="mobile-dock__main"
      >
        <MessageCircle size={19} />
        <span>WhatsApp</span>
      </a>
      <a href={contacts.map} target="_blank" rel="noreferrer">
        <MapPin size={18} />
        <span>Directions</span>
      </a>
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageHeader />
      <main>{children}</main>
      <PageFooter />
      <MobileContactDock />
    </>
  );
}
