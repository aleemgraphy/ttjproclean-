import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  Check,
  CheckCircle2,
  HeartHandshake,
  Leaf,
  MessageCircle,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import {
  greenClaims,
  pageFaqs,
  planHighlights,
  processSteps,
  services,
  site,
  stats,
  trustMarkers,
} from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceGlyph } from "@/components/ui/service-glyph";
import { TestimonialSlider } from "@/components/testimonial-slider";
import { FaqList } from "@/components/faq-list";
import { CtaBand } from "@/components/cta-band";
import { AreaStrip } from "@/components/area-strip";

export const metadata: Metadata = {
  title: "Thoughtful Home & Office Cleaning in Bellevue & Seattle",
  description:
    "TTJ Neat Pro brings thoughtful, eco-friendly cleaning to Bellevue, Seattle, and the Eastside. Background-checked cleaners, plant-based products, and a 100% happiness promise. Where cleaning meets care.",
  alternates: { canonical: "/" },
};

const whyPoints = [
  {
    icon: Leaf,
    title: "Eco-first, always",
    description:
      "Plant-based, biodegradable products that are gentle on your home—and the planet.",
  },
  {
    icon: ShieldCheck,
    title: "People you can trust",
    description:
      "Background-checked, trained, and insured cleaners who treat your home with care.",
  },
  {
    icon: ReceiptText,
    title: "Clear, fair pricing",
    description:
      "An honest quote before we arrive. No surprises, no hidden fees, no pressure.",
  },
  {
    icon: HeartHandshake,
    title: "Happiness promised",
    description:
      "Not quite right? Tell us within 24 hours and we’ll come back to make it right.",
  },
];

const stepIcons = {
  chat: MessageCircle,
  calendar: CalendarDays,
  home: Sparkles,
};

const trustIcons = [
  BadgeCheck,
  Leaf,
  ShieldCheck,
  HeartHandshake,
  Sparkles,
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.displayName,
    description: site.description,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    priceRange: "$$",
    image: `${site.url}/images/hero-cleaning.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.street,
      addressLocality: site.city,
      addressRegion: site.state,
      postalCode: site.postalCode,
      addressCountry: "US",
    },
    areaServed: site.neighborhoods.map((name) => ({
      "@type": "Place",
      name,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.rating,
      reviewCount: site.reviewCount,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="hero__eyebrow">
              <span>
                <Sparkles size={13} aria-hidden="true" />
              </span>
              Bellevue’s feel-good cleaning co.
            </span>
            <h1>
              Your home, <em>glowing.</em>
              <br />
              Your time, yours.
            </h1>
            <p className="hero__description">
              Professional, eco-friendly cleaning for the spaces you love—delivered
              with the care of people who sweat the details. Welcome to a cleaner
              kind of clean.
            </p>
            <span className="hero__slogan">
              <Sparkles size={14} aria-hidden="true" />
              {site.tagline}
            </span>
            <div className="hero__actions">
              <ButtonLink
                href="/contact#quote"
                variant="primary"
                size="lg"
                arrow="up"
              >
                Get a free quote
              </ButtonLink>
              <Link href="/services" className="hero__watch">
                <span className="hero__watch-icon">
                  <ArrowRight size={16} aria-hidden="true" />
                </span>
                Explore our services
              </Link>
            </div>
            <div className="hero__proof">
              <div className="hero__proof-avatars" aria-hidden="true">
                <span className="hero__proof-avatar">SJ</span>
                <span className="hero__proof-avatar">DK</span>
                <span className="hero__proof-avatar">PS</span>
                <span className="hero__proof-avatar">MR</span>
              </div>
              <div>
                <span className="stars" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={11} fill="currentColor" aria-hidden="true" />
                  ))}
                </span>
                <p>
                  <strong>{site.rating}/5 from local homes</strong>
                  Trusted by 500+ local households
                </p>
              </div>
            </div>
          </div>

          <div className="hero__visual">
            <span className="hero__image-accent" aria-hidden="true" />
            <span className="hero__spark hero__spark--one" aria-hidden="true">
              <Sparkles size={32} strokeWidth={1.3} />
            </span>
            <span className="hero__spark hero__spark--two" aria-hidden="true">
              <Sparkles size={23} strokeWidth={1.3} />
            </span>
            <div className="hero__image-wrap">
              <Image
                src="/images/hero-cleaning.jpg"
                alt="A joyful person vacuuming a bright, sunlit living room"
                fill
                priority
                sizes="(max-width: 820px) 90vw, (max-width: 1200px) 40vw, 470px"
              />
            </div>
            <div className="hero__badge">
              <div className="hero__badge-inner">
                <span className="hero__badge-star">
                  <Sparkles size={16} aria-hidden="true" />
                </span>
                <strong>100%</strong>
                <small>Happiness promise</small>
              </div>
            </div>
            <div className="hero__review">
              <span className="stars" role="img" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={11} fill="currentColor" aria-hidden="true" />
                ))}
              </span>
              <p>“Like a deep breath for my whole apartment.”</p>
              <small>Sarah J. · Queen Anne</small>
            </div>
            <div className="hero__eco">
              <Leaf size={16} aria-hidden="true" />
              Plant-based &amp; pet-safe
            </div>
          </div>
        </div>
      </section>

      <div className="trust-bar">
        <div className="container trust-bar__inner">
          {trustMarkers.map((marker, index) => {
            const Icon = trustIcons[index] ?? BadgeCheck;
            return (
              <span className="trust-bar__item" key={marker}>
                <Icon size={17} aria-hidden="true" />
                {marker}
              </span>
            );
          })}
        </div>
      </div>

      <section className="section services-section" id="services">
        <div className="container">
          <div className="services-section__top">
            <SectionHeading
              eyebrow="Our cleaning services"
              title="Care for every kind of clean."
              description="From the everyday reset to the deep-down details, choose a clean that fits your home—and your life. Every visit comes with our full eco kit and our full attention."
              tone="light"
            />
            <Link href="/services" className="text-link">
              View all services <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <Link
                href={`/services/${service.slug}`}
                className="service-card"
                key={service.slug}
              >
                <div className="service-card__top">
                  <span className={`service-card__icon service-card__icon--${service.tint}`}>
                    <ServiceGlyph name={service.icon} size={23} />
                  </span>
                  {service.badge && (
                    <span className="service-card__badge">{service.badge}</span>
                  )}
                </div>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <div className="service-card__footer">
                  <span className="service-card__price">
                    {service.startingPrice === "Custom" ? (
                      <>Tailored quote</>
                    ) : (
                      <>
                        From <strong>{service.startingPrice}</strong>
                      </>
                    )}
                  </span>
                  <span className="service-card__arrow" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container why">
          <div className="why__visual">
            <div className="why__main-image">
              <Image
                src="/images/dusting.jpg"
                alt="A cleaner carefully dusting a shelf in a bright, plant-filled home"
                fill
                sizes="(max-width: 820px) 90vw, 46vw"
              />
            </div>
            <div className="why__small-image">
              <Image
                src="/images/eco-products.jpg"
                alt="A collection of refillable, plant-based cleaning products"
                fill
                sizes="(max-width: 820px) 40vw, 20vw"
              />
            </div>
            <div className="why__stamp">
              <span>
                <BadgeCheck size={15} aria-hidden="true" />
              </span>
              Vetted, trained &amp; genuinely kind
            </div>
          </div>

          <div className="why__copy">
            <SectionHeading
              eyebrow="Why TTJ Neat Pro"
              title="It’s the little things. Then it’s everything."
              description="A clean home is more than a checklist. It’s the exhale when you walk through the door, the fresh sheets, the calm of knowing someone thoughtful has been there."
            />
            <div className="why__points">
              {whyPoints.map((point) => {
                const Icon = point.icon;
                return (
                  <div className="why-point" key={point.title}>
                    <span className="why-point__icon">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <h3>{point.title}</h3>
                      <p>{point.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="why__link">
              <Link href="/about" className="text-link">
                Meet the people behind the polish{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sparkle-banner">
            <div className="sparkle-banner__image">
              <Image
                src="/images/mopping.jpg"
                alt="A person mopping the floor of a bright, peaceful bedroom"
                fill
                sizes="(max-width: 820px) 100vw, 45vw"
              />
              <span className="sparkle-banner__badge">
                Care in every corner
              </span>
            </div>
            <div className="sparkle-banner__content">
              <SectionHeading
                eyebrow="The TTJ difference"
                title="We make your space sparkle—and your life lighter."
                tone="light"
              />
              <ul className="sparkle-checklist">
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  Safe, plant-based products—no harsh chemical smell
                </li>
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  Detail-obsessed cleaners who actually love this work
                </li>
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  Flexible scheduling and easy, human communication
                </li>
                <li>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  A 100% happiness promise, because “good enough” isn’t
                </li>
              </ul>
              <div className="sparkle-banner__actions">
                <ButtonLink href="/contact#quote" variant="aqua" arrow="up">
                  Book your clean
                </ButtonLink>
                <a className="sparkle-banner__phone" href={site.phoneHref}>
                  or call {site.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="process-section__top">
            <SectionHeading
              eyebrow="How it works"
              title="Three steps to a lighter home."
              description="No long questionnaires, no mystery pricing. Just a simple path from “I need help” to “this feels amazing.”"
            />
            <p className="process-note">
              Most quote requests get a personal reply within one business day.
              Real people, every time.
            </p>
          </div>
          <div className="process-grid">
            {processSteps.map((step) => {
              const Icon = stepIcons[step.icon];
              return (
                <article className="process-card" key={step.number}>
                  <div className="process-card__top">
                    <span className="process-card__number">{step.number}</span>
                    <span className="process-card__icon">
                      <Icon size={21} aria-hidden="true" />
                    </span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section pricing-section">
        <div className="container">
          <SectionHeading
            eyebrow="Thoughtful pricing"
            title="Simple pricing. No surprise fees."
            description="Every home is different, so every quote is personal. These starting prices give you a feel for things—your real quote will be confirmed before we clean."
            align="center"
          />
          <div className="pricing-grid">
            {planHighlights.map((plan) => (
              <article
                className={`price-card${plan.popular ? " price-card--highlight" : ""}`}
                key={plan.name}
              >
                <div className="price-card__eyebrow">
                  <span>{plan.eyebrow}</span>
                  {plan.popular && (
                    <span className="price-card__popular">Most loved</span>
                  )}
                </div>
                <h3>{plan.name}</h3>
                <p className="price-card__description">{plan.description}</p>
                <div className="price-card__price-row">
                  <span className="price-card__price">{plan.price}</span>
                  <span className="price-card__suffix">{plan.suffix}</span>
                </div>
                <ul className="price-card__features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={14} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href={plan.href}
                  variant={plan.popular ? "primary" : "secondary"}
                  arrow="up"
                >
                  {plan.cta}
                </ButtonLink>
              </article>
            ))}
          </div>
          <p className="pricing-footnote">
            <Sparkles size={14} aria-hidden="true" />
            Final pricing depends on size, condition, and frequency.{" "}
            <Link href="/pricing">See how pricing works</Link>
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="stats-band">
            <div className="stats-band__inner">
              {stats.map((stat) => (
                <div className="stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section testimonials-section">
        <div className="container testimonials-layout">
          <div>
            <SectionHeading
              eyebrow="Kind words"
              title="The reviews are in. The homes are calm."
              description="Our favorite feedback isn’t about shine—it’s about how people feel when they walk through the door."
            />
            <div className="rating-summary">
              <span className="rating-summary__number">{site.rating}</span>
              <div className="rating-summary__text">
                <span className="stars" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={13} fill="currentColor" aria-hidden="true" />
                  ))}
                </span>
                <strong>Loved by local homes</strong>
                Based on {site.reviewCount}+ client reviews
              </div>
            </div>
          </div>
          <TestimonialSlider />
        </div>
      </section>

      <section className="section green-section">
        <div className="container green-layout">
          <div className="green-visual">
            <div className="green-visual__image">
              <Image
                src="/images/eco-products.jpg"
                alt="Refillable, plastic-free cleaning products from a plant-based kit"
                fill
                sizes="(max-width: 820px) 90vw, 44vw"
              />
              <span className="green-visual__tag">
                <Leaf size={14} aria-hidden="true" /> Our green kit
              </span>
            </div>
            <div className="green-visual__card">
              <Leaf size={20} aria-hidden="true" />
              <strong>100%</strong>
              <p>Biodegradable, plant-based formulas. No chlorine bleach, ever.</p>
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="A lighter footprint"
              title="Clean shouldn’t cost the earth."
              description="Your home should smell like fresh air, not a chemistry experiment. We choose plant-based, biodegradable products and low-waste tools that are safe around little hands and curious paws."
            />
            <div className="green-bullets">
              {greenClaims.slice(0, 3).map((claim) => {
                const icons = {
                  leaf: Leaf,
                  recycle: Sparkles,
                  droplets: Sparkles,
                  heart: HeartHandshake,
                };
                const Icon = icons[claim.icon];
                return (
                  <div className="green-bullet" key={claim.title}>
                    <span className="green-bullet__icon">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <div>
                      <h3>{claim.title}</h3>
                      <p>{claim.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="green-section__link">
              <Link href="/green-living" className="text-link">
                See what’s in our kit <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AreaStrip />

      <section className="section section--tint faq-section">
        <div className="container faq-layout">
          <div className="faq-aside">
            <SectionHeading
              eyebrow="Good to know"
              title="A few things you might be wondering."
              description="Can’t find your answer? A real person is one call or email away."
            />
            <div className="faq-aside__card">
              <p>
                We’re a small local team, and we like it that way. Reach out any
                weekday and we’ll help you choose the right clean.
              </p>
              <a href={site.phoneHref}>
                Call {site.phone} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <FaqList items={pageFaqs.home} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

