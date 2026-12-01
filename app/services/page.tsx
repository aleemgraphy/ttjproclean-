import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  Check,
  Clock3,
  Leaf,
  Minus,
  MoveHorizontal,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { pageFaqs, services, site } from "@/lib/site";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceGlyph } from "@/components/ui/service-glyph";
import { FaqList } from "@/components/faq-list";
import { CtaBand } from "@/components/cta-band";

export const metadata: Metadata = {
  title: "Cleaning Services",
  description:
    "Explore thoughtful home cleaning, deep cleans, move-in / move-out cleaning, vacation rental turns, office cleaning, and kitchen & bath detailing in Bellevue, Seattle, and the Eastside.",
  alternates: { canonical: "/services" },
};

const comparisonRows: {
  label: string;
  home: boolean | "addon";
  deep: boolean | "addon";
  move: boolean | "addon";
}[] = [
  { label: "Kitchen, baths, dusting & floors", home: true, deep: true, move: true },
  { label: "Baseboards, doors & detail edges", home: false, deep: true, move: true },
  { label: "Tile, grout & soap-scum treatment", home: false, deep: true, move: true },
  { label: "Inside cabinets & drawers", home: "addon", deep: "addon", move: true },
  { label: "Inside the refrigerator", home: "addon", deep: "addon", move: true },
  { label: "Interior windows", home: "addon", deep: "addon", move: "addon" },
  { label: "Best for", home: true, deep: true, move: true },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        eyebrow="Cleaning services"
        title={
          <>
            The right clean,
            <br />
            for <em>real life.</em>
          </>
        }
        description={
          <>
            Some weeks call for a quick refresh. Some seasons call for a full
            reset. Whatever your home needs, we bring the same thoughtful
            checklist, eco-friendly kit, and detail-obsessed care.
          </>
        }
        aside={
          <div className="intro-media intro-media--services">
            <div className="intro-media__image">
              <Image
                src="/images/clean-kitchen.jpg"
                alt="A clean, sunlit kitchen with light wood stools and white cabinets"
                fill
                priority
                sizes="(max-width: 820px) 90vw, 42vw"
              />
            </div>
            <div className="intro-media__card">
              <span className="intro-media__icon">
                <Sparkles size={18} aria-hidden="true" />
              </span>
              <div>
                <strong>Every visit includes</strong>
                <p>Plant-based supplies, our full checklist, and a happiness promise.</p>
              </div>
            </div>
            <div className="intro-media__badge">
              <span>{site.rating}</span>
              <small>service rating</small>
            </div>
          </div>
        }
      >
        <ButtonLink href="/contact#quote" variant="primary" size="lg" arrow="up">
          Get a free quote
        </ButtonLink>
        <a className="btn btn--secondary btn--lg" href={site.phoneHref}>
          <span>Call {site.phone}</span>
        </a>
      </PageHero>

      <div className="trust-bar">
        <div className="container trust-bar__inner">
          <span className="trust-bar__item">
            <Leaf size={17} aria-hidden="true" /> Plant-based products
          </span>
          <span className="trust-bar__item">
            <ShieldCheck size={17} aria-hidden="true" /> Fully insured
          </span>
          <span className="trust-bar__item">
            <BadgeCheck size={17} aria-hidden="true" /> Background-checked
          </span>
          <span className="trust-bar__item">
            <CalendarDays size={17} aria-hidden="true" /> Easy scheduling
          </span>
          <span className="trust-bar__item">
            <Sparkles size={17} aria-hidden="true" /> 100% happiness promise
          </span>
        </div>
      </div>

      <section className="services-index">
        <div className="container">
          <div className="services-index__intro">
            <SectionHeading
              eyebrow="Find your fit"
              title="A clean for every chapter."
              description="Not sure where to start? Most new homes begin with a deep clean, then settle into a rhythm of recurring care. We’ll help you decide."
            />
            <Link href="/pricing" className="text-link">
              Compare pricing <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="service-rows">
            {services.map((service) => (
              <article className="service-row" key={service.slug}>
                <div className="service-row__image">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 820px) 100vw, 38vw"
                  />
                  <span className="service-row__image-tag">
                    <ServiceGlyph name={service.icon} size={14} />
                    {service.eyebrow}
                  </span>
                </div>
                <div className="service-row__body">
                  <div className="service-row__meta">
                    <span>{service.cadence}</span>
                    {service.badge && (
                      <span className="service-row__badge">{service.badge}</span>
                    )}
                  </div>
                  <h2>
                    <Link href={`/services/${service.slug}`}>{service.name}</Link>
                  </h2>
                  <p className="service-row__description">
                    {service.tagline} {service.description}
                  </p>
                  <div className="service-row__chips" aria-label="Highlights">
                    {service.perfectFor.map((item) => (
                      <span key={item.title}>{item.title}</span>
                    ))}
                    <span>
                      <Clock3
                        size={11}
                        aria-hidden="true"
                        style={{ display: "inline", marginRight: 4, verticalAlign: -1 }}
                      />
                      {service.duration}
                    </span>
                  </div>
                  <div className="service-row__footer">
                    <span className="service-row__price">
                      <span>
                        {service.startingPrice === "Custom" ? "Tailored quote" : "Starting from"}
                      </span>
                      {service.startingPrice !== "Custom" && (
                        <strong>{service.startingPrice}</strong>
                      )}
                    </span>
                    <Link
                      href={`/services/${service.slug}`}
                      className="btn btn--secondary btn--sm"
                    >
                      <span>Explore this clean</span>
                      <ArrowUpRight className="btn__icon" size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionHeading
            eyebrow="Compare at a glance"
            title="What’s included, plainly."
            description="Three of our most popular cleans, side by side. Add-ons can fill any gap—just ask when you request your quote."
            align="center"
          />
          <p className="compare-scroll-hint">
            <MoveHorizontal size={15} aria-hidden="true" />
            Swipe sideways to compare all three cleans
          </p>
          <div className="compare-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th scope="col">What’s included</th>
                  <th scope="col">Home clean</th>
                  <th scope="col" className="is-highlighted">
                    Deep clean
                  </th>
                  <th scope="col">Move clean</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {row.label === "Best for" ? (
                      <>
                        <td>Ongoing upkeep</td>
                        <td className="is-highlighted">First-time reset</td>
                        <td>Empty homes</td>
                      </>
                    ) : (
                      (["home", "deep", "move"] as const).map((key) => (
                        <td
                          key={key}
                          className={key === "deep" ? "is-highlighted" : undefined}
                        >
                          {row[key] === true ? (
                            <span className="compare-yes">
                              <Check size={15} aria-hidden="true" />
                              <span className="sr-only">Included</span>
                            </span>
                          ) : row[key] === "addon" ? (
                            <span className="compare-addon">Add-on</span>
                          ) : (
                            <span className="compare-no">
                              <Minus size={15} aria-hidden="true" />
                              <span className="sr-only">Not included</span>
                            </span>
                          )}
                        </td>
                      ))
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="pricing-footnote">
            <Sparkles size={14} aria-hidden="true" />
            Every service is customizable. <Link href="/contact#quote">Tell us what you need</Link> and we’ll build the right checklist.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="service-promise">
            <div className="service-promise__copy">
              <SectionHeading
                eyebrow="Our promise"
                title="The details matter. So do you."
                description="We’re not here to rush through a checklist. We’re here to care for your home the way we’d care for our own—with respect, intention, and a genuine love of the details."
              />
              <div className="service-promise__points">
                <span>
                  <ShieldCheck size={16} aria-hidden="true" /> Vetted & insured team
                </span>
                <span>
                  <Leaf size={16} aria-hidden="true" /> Plant-based supplies
                </span>
                <span>
                  <BadgeCheck size={16} aria-hidden="true" /> Happiness guaranteed
                </span>
              </div>
              <ButtonLink href="/about" variant="secondary" arrow="up">
                How we care for your home
              </ButtonLink>
            </div>
            <div className="service-promise__quote">
              <span className="service-promise__mark" aria-hidden="true">
                <Sparkles size={22} />
              </span>
              <blockquote>
                “A clean home should feel like a deep breath. That’s the standard
                we clean to.”
              </blockquote>
              <p>The TTJ Neat Pro team</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint faq-section">
        <div className="container faq-layout">
          <div className="faq-aside">
            <SectionHeading
              eyebrow="Service questions"
              title="The details, answered."
              description="A little clarity goes a long way. If your question isn’t here, just reach out."
            />
            <div className="faq-aside__card">
              <p>Not sure which clean is right for your home? We’re happy to help you choose.</p>
              <a href={site.phoneHref}>
                Call {site.phone} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <FaqList items={pageFaqs.services} />
        </div>
      </section>

      <CtaBand
        title="Let’s find your perfect clean."
        description="Tell us a little about your space. We’ll reply with a thoughtful recommendation and a clear starting quote—no pressure, ever."
      />
    </>
  );
}
