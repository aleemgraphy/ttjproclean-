"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Leaf,
  Menu,
  PhoneCall,
  Sparkles,
  X,
} from "lucide-react";
import { services, site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { ServiceGlyph } from "@/components/ui/service-glyph";

export function SiteHeader() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const servicesActive =
    pathname === "/services" || pathname.startsWith("/services/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.classList.add("nav-open");
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        window.setTimeout(() => menuButtonRef.current?.focus(), 0);
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = Array.from(
        mobileMenuRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("nav-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!servicesOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [servicesOpen]);

  return (
    <>
      <div className="announcement">
        <div className="announcement__inner">
          <p>
            <Sparkles size={14} aria-hidden="true" />
            <span className="announcement__long">
              New around here? Enjoy <strong>$25 off</strong> your first deep
              clean.
            </span>
            <span className="announcement__short">
              New clients get <strong>$25 off</strong> a first deep clean.
            </span>
            <Link href="/contact?service=deep-cleaning#quote">
              Claim your quote <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </p>
          <a className="announcement__phone" href={site.phoneHref}>
            <PhoneCall size={13} aria-hidden="true" />
            {site.phone}
          </a>
        </div>
      </div>

      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="site-header__inner container">
          <Logo />

          <nav className="desktop-nav" aria-label="Primary navigation">
            <Link
              href="/"
              className={pathname === "/" ? "is-active" : undefined}
            >
              Home
            </Link>
            <div
              className="nav-dropdown"
              ref={dropdownRef}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setServicesOpen(false);
                  servicesTriggerRef.current?.focus();
                }
              }}
            >
              <button
                ref={servicesTriggerRef}
                type="button"
                className={`nav-dropdown__trigger${servicesActive ? " is-active" : ""}`}
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                aria-haspopup="true"
                onClick={() => setServicesOpen((value) => !value)}
              >
                Services
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  className={servicesOpen ? "is-rotated" : undefined}
                />
              </button>
              {servicesOpen && (
                <div
                  className="nav-dropdown__panel"
                  id="services-menu"
                  aria-label="Cleaning services"
                >
                  <div className="nav-dropdown__links">
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="nav-dropdown__link"
                      >
                        <span
                          className={`nav-dropdown__icon nav-dropdown__icon--${service.tint}`}
                        >
                          <ServiceGlyph name={service.icon} size={17} />
                        </span>
                        <span>
                          <strong>{service.navName}</strong>
                          <small>{service.startingPrice === "Custom" ? "Custom quote" : `From ${service.startingPrice}`}</small>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="nav-dropdown__aside">
                    <Leaf size={20} aria-hidden="true" />
                    <p>Plant-based products. People-first care.</p>
                    <Link href="/services">
                      Explore all services <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              )}
            </div>
            {site.nav.slice(2).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href))
                    ? "is-active"
                    : undefined
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="site-header__actions">
            <a className="header-phone" href={site.phoneHref}>
              <span className="header-phone__icon">
                <PhoneCall size={15} aria-hidden="true" />
              </span>
              <span>
                <small>Questions? Call us</small>
                <strong>{site.phone}</strong>
              </span>
            </a>
            <ButtonLink
              href="/contact#quote"
              variant="primary"
              size="sm"
              arrow="up"
              className="header-cta"
            >
              Book a clean
            </ButtonLink>
            <button
              ref={menuButtonRef}
              type="button"
              className="menu-toggle"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={21} aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          ref={mobileMenuRef}
          className="mobile-menu"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="mobile-menu__header">
            <Logo />
            <button
              ref={closeButtonRef}
              type="button"
              className="mobile-menu__close"
              onClick={() => {
                setMobileOpen(false);
                window.setTimeout(() => menuButtonRef.current?.focus(), 0);
              }}
              aria-label="Close menu"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <div className="mobile-menu__body">
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {site.nav.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href))
                      ? "is-active"
                      : undefined
                  }
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {item.label}
                  <ArrowUpRight size={19} aria-hidden="true" />
                </Link>
              ))}
            </nav>
            <div className="mobile-menu__services">
              <p className="mobile-menu__label">Popular services</p>
              {services.slice(0, 4).map((service) => (
                <Link key={service.slug} href={`/services/${service.slug}`}>
                  {service.navName}
                </Link>
              ))}
            </div>
            <div className="mobile-menu__footer">
              <ButtonLink href="/contact#quote" variant="aqua" arrow="up">
                Get a free quote
              </ButtonLink>
              <a href={site.phoneHref} className="mobile-menu__phone">
                <PhoneCall size={16} aria-hidden="true" />
                {site.phone}
              </a>
              <p>
                {site.serviceArea} · {site.hours}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
