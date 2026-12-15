import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Check,
  ClipboardCheck,
  Clock3,
  KeyRound,
  Mail,
  Phone,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { commercialSectors, site } from "@/lib/site";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { CommercialProposalForm } from "@/components/commercial-proposal-form";

export const metadata: Metadata = {
  title: "Commercial Cleaning Proposal",
  description:
    "Request a tailored commercial or government cleaning proposal for your church, government office, community center, office building, property portfolio, retail space, or nonprofit in Bellevue, Seattle, and the Eastside.",
  alternates: { canonical: "/commercial-proposal" },
};

const proposalMarkers = [
  { label: "Recurring janitorial contracts", icon: RefreshCw },
  { label: "Written scopes of work", icon: ClipboardCheck },
  { label: "After-hours access planning", icon: KeyRound },
  { label: "Multi-site coordination", icon: Building2 },
  { label: "Insured & vetted team", icon: BadgeCheck },
];

export default function CommercialProposalPage() {
  return (
    <>
      <PageHero
        compact
        crumbs={[
          { label: "Services", href: "/services" },
          { label: "Commercial proposal" },
        ]}
        eyebrow="Commercial & government"
        title={
          <>
            Let&apos;s build your commercial
            <br />
            cleaning <em>proposal.</em>
          </>
        }
        description="Tell us about your facilities, schedules, and requirements. We'll follow up within one business day to arrange a walkthrough and prepare a written scope for your organization."
        aside={
          <div className="contact-hero-note">
            <div className="contact-hero-note__top">
              <span>
                <Building2 size={19} aria-hidden="true" />
              </span>
              <div>
                <small>Built for organizations</small>
                <strong>A proposal shaped around your facility.</strong>
              </div>
            </div>
            <p>
              Churches, government offices, community centers, office buildings,
              property managers, retail establishments, and nonprofits all have
              different rhythms. We plan around yours.
            </p>
            <div className="contact-hero-note__bottom">
              <span>
                <ClipboardCheck size={14} aria-hidden="true" />
                Written scope included
              </span>
              <span>
                <Clock3 size={14} aria-hidden="true" />
                Reply within 1 business day
              </span>
            </div>
          </div>
        }
      >
        <ButtonLink href="#proposal" variant="primary" size="lg" arrow="none">
          Start a proposal request
        </ButtonLink>
        <a className="btn btn--secondary btn--lg" href={site.phoneHref}>
          <Phone size={16} aria-hidden="true" />
          <span>{site.phone}</span>
        </a>
      </PageHero>

      <div className="trust-bar">
        <div className="container trust-bar__inner">
          {proposalMarkers.map((marker) => {
            const Icon = marker.icon;
            return (
              <span className="trust-bar__item" key={marker.label}>
                <Icon size={17} aria-hidden="true" />
                {marker.label}
              </span>
            );
          })}
        </div>
      </div>

      <section className="contact-section" id="proposal">
        <div className="container contact-layout">
          <div className="contact-main">
            <CommercialProposalForm />

            <div className="contact-next">
              <p className="contact-next__head">
                <Sparkles size={14} aria-hidden="true" /> What happens next
              </p>
              <div className="contact-next__grid">
                <div className="contact-next__item">
                  <span>01</span>
                  <strong>We review your details</strong>
                  <p>
                    A commercial team member reads your request and plans the
                    right questions for your facility.
                  </p>
                </div>
                <div className="contact-next__item">
                  <span>02</span>
                  <strong>Walkthrough &amp; written scope</strong>
                  <p>
                    We visit, learn how your team uses the space, and put every
                    service and schedule in writing.
                  </p>
                </div>
                <div className="contact-next__item">
                  <span>03</span>
                  <strong>You choose the rhythm</strong>
                  <p>
                    Once the scope feels right, we agree on a start date and
                    recurring schedule that fits your operations.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside className="contact-aside" aria-label="Commercial proposal details">
            <div className="contact-card contact-card--dark">
              <p className="contact-card__eyebrow">
                <ClipboardCheck size={14} aria-hidden="true" /> Built for your team
              </p>
              <h2>A written scope, not a guess.</h2>
              <p>
                Commercial customers have different needs from residential
                clients. Your proposal will cover the spaces, schedules, access
                rules, and recurring services your organization actually relies
                on.
              </p>
              <div className="contact-quick-list">
                <span>
                  <Check size={14} aria-hidden="true" /> Walkthrough included
                </span>
                <span>
                  <Check size={14} aria-hidden="true" /> Recurring janitorial
                  schedules
                </span>
                <span>
                  <Check size={14} aria-hidden="true" /> One point of contact
                </span>
                <span>
                  <Check size={14} aria-hidden="true" /> Multi-site coordination
                </span>
              </div>
            </div>

            <div className="contact-card">
              <p className="contact-card__eyebrow">
                <Phone size={14} aria-hidden="true" /> Prefer to talk?
              </p>
              <h2>We&apos;re right here.</h2>
              <p>
                Call or email us and we&apos;ll help you gather what your team
                needs for a commercial cleaning proposal.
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
                    <a href={site.emailHref}>
                      {site.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-map">
              <span className="contact-map__rings" aria-hidden="true" />
              <span className="contact-map__pin">
                <Building2 size={16} aria-hidden="true" />
              </span>
              <h3>Organizations we support</h3>
              <p>
                We work with commercial and government clients across Bellevue,
                Seattle, and the Eastside.
              </p>
              <div className="contact-area">
                {commercialSectors.map((sector) => (
                  <span key={sector.id}>{sector.title}</span>
                ))}
              </div>
              <Link
                href="/services/office-cleaning"
                className="contact-card__link"
              >
                Explore commercial cleaning{" "}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
