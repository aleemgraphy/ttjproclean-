import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { faqs, site } from "@/lib/site";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { QuoteForm } from "@/components/quote-form";
import { FaqList } from "@/components/faq-list";

export const metadata: Metadata = {
  title: "Contact & Free Quote",
  description:
    "Request a free, personal cleaning quote from TTJ Neat Pro. Serving Bellevue, Seattle, and the Eastside with thoughtful, eco-friendly home and office cleaning.",
  alternates: { canonical: "/contact" },
};

type ContactPageProps = {
  searchParams: Promise<{ service?: string | string[] }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const requestedService =
    typeof params.service === "string" ? params.service : undefined;

  return (
    <>
      <PageHero
        compact
        crumbs={[{ label: "Contact" }]}
        eyebrow="Say hello"
        title={
          <>
            Let’s make home
            <br />
            feel <em>lighter.</em>
          </>
        }
        description={
          <>
            Tell us a little about your space and we’ll send a clear, personal quote
            within one business day. No pressure, no automated pricing, no
            commitment.
          </>
        }
        aside={
          <div className="contact-hero-note">
            <div className="contact-hero-note__top">
              <span>
                <MessageCircle size={19} aria-hidden="true" />
              </span>
              <div>
                <small>Real people. Real care.</small>
                <strong>A thoughtful reply—not a bot.</strong>
              </div>
            </div>
            <p>
              We’re a small local team. You’ll hear from someone who actually knows
              the homes we clean and can help you choose the right service.
            </p>
            <div className="contact-hero-note__bottom">
              <span>
                <Clock3 size={14} aria-hidden="true" />
                Mon–Fri, 8am–5pm
              </span>
              <span>
                <Sparkles size={14} aria-hidden="true" />
                Usually same-day
              </span>
            </div>
          </div>
        }
      >
        <ButtonLink href="#quote" variant="primary" size="lg" arrow="none">
          Jump to the quote
        </ButtonLink>
        <a className="btn btn--secondary btn--lg" href={site.phoneHref}>
          <Phone size={16} aria-hidden="true" />
          <span>{site.phone}</span>
        </a>
      </PageHero>

      <section className="contact-section" id="quote">
        <div className="container contact-layout">
          <div className="contact-main">
            <QuoteForm initialService={requestedService} />
            <div className="contact-next">
              <p className="contact-next__head">
                <Sparkles size={14} aria-hidden="true" /> What happens next
              </p>
              <div className="contact-next__grid">
                <div className="contact-next__item">
                  <span>01</span>
                  <strong>We read the details</strong>
                  <p>A real person reviews your home, timing, and priorities.</p>
                </div>
                <div className="contact-next__item">
                  <span>02</span>
                  <strong>You get a clear quote</strong>
                  <p>A personal price and checklist, usually within one business day.</p>
                </div>
                <div className="contact-next__item">
                  <span>03</span>
                  <strong>We find your date</strong>
                  <p>Once it feels right, we confirm the clean and take it from there.</p>
                </div>
              </div>
            </div>
          </div>

          <aside className="contact-aside" aria-label="Contact information">
            <div className="contact-card contact-card--dark">
              <p className="contact-card__eyebrow">
                <Phone size={14} aria-hidden="true" /> Prefer to talk?
              </p>
              <h2>We’re right here.</h2>
              <p>
                Call during office hours or send a note anytime. We’ll get back to
                you with a real answer—not a template.
              </p>
              <div className="contact-card__details">
                <div className="contact-card__detail">
                  <Phone size={16} aria-hidden="true" />
                  <div>
                    <span>Call or text</span>
                    <a href={site.phoneHref}>{site.phone}</a>
                  </div>
                </div>
                <div className="contact-card__detail">
                  <Mail size={16} aria-hidden="true" />
                  <div>
                    <span>Email</span>
                    <a href={site.emailHref}>{site.email}</a>
                  </div>
                </div>
                <div className="contact-card__detail">
                  <MapPin size={16} aria-hidden="true" />
                  <div>
                    <span>Our home base</span>
                    <a
                      href={site.mapsHref}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {site.address}
                    </a>
                  </div>
                </div>
                <div className="contact-card__detail">
                  <Clock3 size={16} aria-hidden="true" />
                  <div>
                    <span>Office hours</span>
                    <strong>{site.hours}</strong>
                    <strong>{site.hoursExtended}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-map">
              <span className="contact-map__rings" aria-hidden="true" />
              <span className="contact-map__pin">
                <MapPin size={16} aria-hidden="true" />
              </span>
              <h3>Bellevue &amp; the Eastside</h3>
              <p>
                Based in Bellevue, we care for homes across the Eastside and
                Seattle. Share your ZIP code and we’ll confirm your area.
              </p>
              <div className="contact-area">
                {site.neighborhoods.slice(0, 10).map((neighborhood) => (
                  <span key={neighborhood}>{neighborhood}</span>
                ))}
              </div>
              <Link href="/services" className="contact-card__link">
                Explore our services <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="contact-card">
              <p className="contact-card__eyebrow">
                <CalendarDays size={14} aria-hidden="true" /> Planning ahead?
              </p>
              <h2>Good dates book first.</h2>
              <p>
                Weekend visits are limited, and the weeks around a move fill up
                quickly. Send your ideal timing and we’ll do our best to make it
                work.
              </p>
              <div className="contact-card__hours">
                <span>Best for moves &amp; rentals</span>
                <strong>2–3 weeks ahead</strong>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-quick-list">
                <span>
                  <Check size={14} aria-hidden="true" /> Free, personal quote
                </span>
                <span>
                  <Check size={14} aria-hidden="true" /> Plant-based supplies included
                </span>
                <span>
                  <Check size={14} aria-hidden="true" /> Flexibility to reschedule
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--tint faq-section">
        <div className="container faq-layout">
          <div className="faq-aside">
            <SectionHeading
              eyebrow="Before you book"
              title="A few things to know."
              description="The little details that make booking feel easy—answered up front, so you can get back to your day."
            />
            <div className="faq-aside__card">
              <p>
                Still deciding? A quick call is often the easiest way to figure out
                the right clean.
              </p>
              <a href={site.phoneHref}>
                Call {site.phone} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <FaqList items={faqs.slice(0, 6)} />
        </div>
      </section>
    </>
  );
}
