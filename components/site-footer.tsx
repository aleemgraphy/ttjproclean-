import Link from "next/link";
import { Heart, Leaf, Mail, MapPin, Phone, Star } from "lucide-react";
import { services, site } from "@/lib/site";
import { Logo } from "@/components/ui/logo";
import { NewsletterForm } from "@/components/newsletter-form";

const companyLinks = [
  { label: "About us", href: "/about" },
  { label: "Green living", href: "/green-living" },
  { label: "Contact", href: "/contact" },
  { label: "Get a quote", href: "/contact#quote" },
  { label: "Commercial proposals", href: "/commercial-proposal" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__glow" aria-hidden="true" />
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Logo inverted />
            <p className="site-footer__tagline">
              Thoughtful cleaning for homes and people who deserve a little more
              calm.
            </p>
            <div className="site-footer__rating">
              <span className="stars" role="img" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={13} fill="currentColor" aria-hidden="true" />
                ))}
              </span>
              <span>
                {site.rating} from {site.reviewCount}+ local homes
              </span>
            </div>
            <div className="site-footer__badges">
              <span>
                <Leaf size={14} aria-hidden="true" /> Plant-based
              </span>
              <span>
                <Heart size={14} aria-hidden="true" /> People-first
              </span>
            </div>
          </div>

          <div className="site-footer__links">
            <div>
              <h3>Services</h3>
              <ul>
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link href={`/services/${service.slug}`}>
                      {service.navName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Company</h3>
              <ul>
                {companyLinks.map((link) => (
                  <li key={link.href + link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Get in touch</h3>
              <ul className="site-footer__contact">
                <li>
                  <a href={site.phoneHref}>
                    <Phone size={15} aria-hidden="true" />
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a href={site.emailHref}>
                    <Mail size={15} aria-hidden="true" />
                    {site.email}
                  </a>
                </li>
                <li>
                  <a
                    href={site.mapsHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MapPin size={15} aria-hidden="true" />
                    {site.address}
                  </a>
                </li>
              </ul>
              <p className="site-footer__hours">
                {site.serviceArea}
                <br />
                {site.hours}
              </p>
            </div>
          </div>

          <div className="site-footer__newsletter">
            <p className="site-footer__eyebrow">The neat letter</p>
            <h3>A little calm in your inbox.</h3>
            <p>
              Seasonal home rituals, eco-friendly tips, and first dibs on open
              cleaning dates. No noise, we promise.
            </p>
            <NewsletterForm />
            <small>By subscribing, you agree to our privacy policy.</small>
          </div>
        </div>

        <div className="site-footer__wordmark" aria-hidden="true">
          <span>where cleaning meets care.</span>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Locally operated in{" "}
            {site.city}, {site.state}.
          </p>
          <div>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/credits">Photo credits</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

